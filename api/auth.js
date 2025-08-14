const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Simple health check for auth routes
router.get('/health', (req, res) => {
    res.json({ message: 'Auth routes working', timestamp: new Date().toISOString() });
});

// Admin login with hardcoded credentials for now
router.post('/admin/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Hardcoded admin credentials
        const ADMIN_EMAIL = 'admin@simplestore.com';
        const ADMIN_PASSWORD = 'admin123';

        if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
            return res.status(400).json({ message: 'Invalid admin credentials' });
        }

        // Generate JWT
        const token = jwt.sign(
            { userId: 'admin', isAdmin: true },
            process.env.JWT_SECRET || 'fallback-secret',
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Admin login successful',
            token,
            admin: {
                id: 'admin',
                name: 'Admin User',
                email: ADMIN_EMAIL,
                isAdmin: true
            }
        });
    } catch (error) {
        console.error('Auth error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Verify token
router.get('/verify', (req, res) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');

        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');

        if (decoded.isAdmin) {
            return res.json({
                user: {
                    id: 'admin',
                    name: 'Admin User',
                    email: 'admin@simplestore.com',
                    isAdmin: true
                }
            });
        }

        res.json({ message: 'Token verified', user: decoded });
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
});

module.exports = router;
