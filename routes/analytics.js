const express = require('express');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const auth = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/analytics/dashboard
// @desc    Get dashboard analytics data
// @access  Private
router.get('/dashboard', auth, async (req, res) => {
    try {
        // Get current date and time ranges
        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

        // Basic counts
        const totalUsers = await User.countDocuments();
        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();

        // Revenue calculations
        const orders = await Order.find({ status: { $ne: 'cancelled' } });
        const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
        const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

        // Recent growth calculations
        const recentUsers = await User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });
        const recentOrders = await Order.countDocuments({ createdAt: { $gte: sevenDaysAgo } });
        const recentRevenue = await Order.aggregate([
            {
                $match: {
                    createdAt: { $gte: sevenDaysAgo },
                    status: { $ne: 'cancelled' },
                },
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: '$totalAmount' },
                },
            },
        ]);

        // Sales by status
        const ordersByStatus = await Order.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                    revenue: { $sum: '$totalAmount' },
                },
            },
        ]);

        // Top selling products
        const topProducts = await Order.aggregate([
            { $unwind: '$items' },
            {
                $group: {
                    _id: '$items.product',
                    totalSold: { $sum: '$items.quantity' },
                    totalRevenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } },
                },
            },
            {
                $lookup: {
                    from: 'products',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'product',
                },
            },
            { $unwind: '$product' },
            {
                $project: {
                    name: '$product.name',
                    totalSold: 1,
                    totalRevenue: 1,
                },
            },
            { $sort: { totalSold: -1 } },
            { $limit: 5 },
        ]);

        // Sales by category
        const salesByCategory = await Order.aggregate([
            { $unwind: '$items' },
            {
                $lookup: {
                    from: 'products',
                    localField: 'items.product',
                    foreignField: '_id',
                    as: 'product',
                },
            },
            { $unwind: '$product' },
            {
                $group: {
                    _id: '$product.category',
                    totalSales: { $sum: '$items.quantity' },
                    totalRevenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } },
                },
            },
        ]);

        // Monthly revenue trend (last 6 months)
        const sixMonthsAgo = new Date(now.getTime() - 6 * 30 * 24 * 60 * 60 * 1000);
        const monthlyRevenue = await Order.aggregate([
            {
                $match: {
                    createdAt: { $gte: sixMonthsAgo },
                    status: { $ne: 'cancelled' },
                },
            },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' },
                    },
                    revenue: { $sum: '$totalAmount' },
                    orders: { $sum: 1 },
                },
            },
            {
                $sort: { '_id.year': 1, '_id.month': 1 },
            },
        ]);

        // Recent orders for dashboard
        const recentOrdersList = await Order.find()
            .populate('user', 'name email')
            .populate('items.product', 'name')
            .sort({ createdAt: -1 })
            .limit(5);

        // Calculate growth rates
        const userGrowthRate = totalUsers > 0 ? (recentUsers / totalUsers) * 100 : 0;
        const revenueThisWeek = recentRevenue.length > 0 ? recentRevenue[0].total : 0;

        res.json({
            overview: {
                totalUsers,
                totalProducts,
                totalOrders,
                totalRevenue,
                averageOrderValue,
                userGrowthRate,
                recentOrders: recentOrders,
                revenueThisWeek,
            },
            ordersByStatus,
            topProducts,
            salesByCategory,
            monthlyRevenue,
            recentOrdersList,
        });
    } catch (error) {
        console.error('Analytics error:', error.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/analytics/sales
// @desc    Get detailed sales analytics
// @access  Private
router.get('/sales', auth, async (req, res) => {
    try {
        const { startDate, endDate, period = 'daily' } = req.query;

        let matchConditions = { status: { $ne: 'cancelled' } };

        if (startDate && endDate) {
            matchConditions.createdAt = {
                $gte: new Date(startDate),
                $lte: new Date(endDate),
            };
        }

        let groupBy;
        switch (period) {
            case 'daily':
                groupBy = {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' },
                    day: { $dayOfMonth: '$createdAt' },
                };
                break;
            case 'weekly':
                groupBy = {
                    year: { $year: '$createdAt' },
                    week: { $week: '$createdAt' },
                };
                break;
            case 'monthly':
                groupBy = {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' },
                };
                break;
            default:
                groupBy = {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' },
                    day: { $dayOfMonth: '$createdAt' },
                };
        }

        const salesData = await Order.aggregate([
            { $match: matchConditions },
            {
                $group: {
                    _id: groupBy,
                    revenue: { $sum: '$totalAmount' },
                    orders: { $sum: 1 },
                    averageOrderValue: { $avg: '$totalAmount' },
                },
            },
            { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } },
        ]);

        res.json(salesData);
    } catch (error) {
        console.error('Sales analytics error:', error.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
