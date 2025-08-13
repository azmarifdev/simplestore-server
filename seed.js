const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const sampleProducts = [
    {
        name: 'Premium Wireless Headphones',
        description:
            'High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
        category: 'electronics',
        stock: 25,
    },
    {
        name: 'Smart Fitness Watch',
        description:
            'Advanced fitness tracker with heart rate monitoring, GPS, and smartphone connectivity. Track your health and fitness goals.',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
        category: 'electronics',
        stock: 15,
    },
    {
        name: 'Organic Cotton T-Shirt',
        description:
            'Comfortable and sustainable organic cotton t-shirt. Available in multiple colors and sizes. Perfect for everyday wear.',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
        category: 'clothing',
        stock: 50,
    },
    {
        name: 'Professional Camera',
        description: 'High-resolution digital camera with advanced features for photography enthusiasts and professionals.',
        price: 899.99,
        image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=500&fit=crop',
        category: 'electronics',
        stock: 8,
    },
    {
        name: 'Leather Messenger Bag',
        description:
            'Handcrafted leather messenger bag perfect for work or travel. Durable and stylish with multiple compartments.',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
        category: 'accessories',
        stock: 20,
    },
    {
        name: 'Ergonomic Office Chair',
        description:
            'Comfortable ergonomic office chair designed for long working hours. Adjustable height and lumbar support.',
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop',
        category: 'furniture',
        stock: 12,
    },
    {
        name: 'Stainless Steel Water Bottle',
        description: 'Eco-friendly stainless steel water bottle that keeps drinks cold for 24 hours or hot for 12 hours.',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop',
        category: 'accessories',
        stock: 100,
    },
    {
        name: 'Bluetooth Speaker',
        description:
            'Portable Bluetooth speaker with excellent sound quality and long battery life. Perfect for outdoor activities.',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop',
        category: 'electronics',
        stock: 35,
    },
    {
        name: 'Cozy Knit Sweater',
        description: 'Warm and comfortable knit sweater made from premium materials. Perfect for cold weather.',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=500&fit=crop',
        category: 'clothing',
        stock: 30,
    },
    {
        name: 'Wooden Desk Lamp',
        description:
            'Modern wooden desk lamp with adjustable brightness. Eco-friendly and stylish addition to any workspace.',
        price: 69.99,
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop',
        category: 'furniture',
        stock: 18,
    },
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing products
        await Product.deleteMany({});
        console.log('Cleared existing products');

        // Insert sample products
        await Product.insertMany(sampleProducts);
        console.log('Sample products inserted successfully');

        console.log(`${sampleProducts.length} products have been added to the database`);
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
