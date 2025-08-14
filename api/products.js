const express = require('express');
const router = express.Router();

// Sample products data
const sampleProducts = [
    {
        _id: '1',
        name: 'iPhone 15 Pro Max',
        price: 1199.99,
        description: 'Latest iPhone with advanced features',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80',
        inStock: true,
        stock: 50
    },
    {
        _id: '2', 
        name: 'Samsung Galaxy S24 Ultra',
        price: 1299.99,
        description: 'Premium Android smartphone',
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=80',
        inStock: true,
        stock: 30
    },
    {
        _id: '3',
        name: 'Nike Air Max 270',
        price: 150.00,
        description: 'Comfortable running shoes',
        category: 'Fashion',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
        inStock: true,
        stock: 100
    }
];

// Get all products
router.get('/', (req, res) => {
    try {
        res.json({
            success: true,
            count: sampleProducts.length,
            data: sampleProducts
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
});

// Get product by ID
router.get('/:id', (req, res) => {
    try {
        const product = sampleProducts.find(p => p._id === req.params.id);
        
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching product', error: error.message });
    }
});

// Health check
router.get('/health', (req, res) => {
    res.json({ message: 'Products routes working', timestamp: new Date().toISOString() });
});

module.exports = router;
