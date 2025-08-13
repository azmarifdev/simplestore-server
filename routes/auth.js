const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = new User({
            name,
            email,
            password: hashedPassword,
        });

        await user.save();

        // Generate JWT
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.status(201).json({
            message: 'User created successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate JWT
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Admin Login
router.post('/admin/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Hardcoded admin credentials for demo
        const ADMIN_EMAIL = 'admin@simplestore.com';
        const ADMIN_PASSWORD = 'admin123';

        if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
            return res.status(400).json({ message: 'Invalid admin credentials' });
        }

        // Generate JWT for admin
        const token = jwt.sign(
            {
                userId: 'admin',
                isAdmin: true,
            },
            process.env.JWT_SECRET,
            { expiresIn: '7d' },
        );

        res.json({
            message: 'Admin login successful',
            token,
            admin: {
                id: 'admin',
                name: 'Admin User',
                email: ADMIN_EMAIL,
                isAdmin: true,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Verify Token
router.get('/verify', async (req, res) => {
    try {
        const token = req.header('x-auth-token') || req.header('Authorization')?.replace('Bearer ', '');

        if (!token) {
            return res.status(401).json({ message: 'No token, authorization denied' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.isAdmin) {
            return res.json({
                user: {
                    id: 'admin',
                    name: 'Admin User',
                    email: 'admin@simplestore.com',
                    isAdmin: true,
                },
            });
        }

        const user = await User.findById(decoded.userId).select('-password');
        if (!user) {
            return res.status(401).json({ message: 'Token is not valid' });
        }

        res.json({ user });
    } catch (error) {
        res.status(401).json({ message: 'Token is not valid' });
    }
});

module.exports = router;
