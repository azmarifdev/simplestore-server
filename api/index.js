const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(
    cors({
        origin: [
            'http://localhost:3000',
            'http://localhost:4000',
            'https://simplestore-client.vercel.app',
            'https://simplestore-admin.vercel.app',
        ],
        credentials: true,
    }),
);
app.use(express.json({ limit: '10mb' }));

// MongoDB connection with caching for serverless
let cachedConnection = null;

const connectToDatabase = async () => {
    if (cachedConnection && mongoose.connection.readyState === 1) {
        console.log('Using cached MongoDB connection');
        return cachedConnection;
    }

    try {
        const mongoUri = process.env.MONGODB_URI;

        if (!mongoUri) {
            throw new Error('MONGODB_URI environment variable is not set');
        }

        console.log('Connecting to MongoDB...');

        const connection = await mongoose.connect(mongoUri, {
            bufferCommands: false,
            // Modern mongoose options
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
            maxPoolSize: 10,
            minPoolSize: 1,
        });

        cachedConnection = connection;
        console.log('MongoDB connected successfully');

        // Add connection event listeners
        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.log('MongoDB disconnected');
            cachedConnection = null;
        });

        return connection;
    } catch (error) {
        console.error('MongoDB connection error:', error);
        cachedConnection = null;
        throw error;
    }
};

// Import local routes (same directory)
let authRoutes, productRoutes, healthHandler;

try {
    authRoutes = require('./auth');
    productRoutes = require('./products');
    healthHandler = require('./health');
    console.log('Local routes imported successfully');
} catch (error) {
    console.error('Local route import error:', error);
    // Fallback to parent directory routes
    try {
        authRoutes = require('../routes/auth');
        productRoutes = require('../routes/products');
        console.log('Parent directory routes imported as fallback');
    } catch (fallbackError) {
        console.error('Fallback route import error:', fallbackError);
        authRoutes = null;
        productRoutes = null;
    }
}

// Routes
if (authRoutes) {
    app.use('/api/auth', authRoutes);
}
if (productRoutes) {
    app.use('/api/products', productRoutes);
}

// Health check route
if (healthHandler) {
    app.get('/api/health', healthHandler);
}

// Fallback routes for missing endpoints
app.get('/api/orders', (req, res) => {
    res.json({ message: 'Orders endpoint - coming soon', data: [] });
});

app.get('/api/users', (req, res) => {
    res.json({ message: 'Users endpoint - coming soon', data: [] });
});

app.get('/api/analytics', (req, res) => {
    res.json({ message: 'Analytics endpoint - coming soon', data: {} });
});

// Health check route
app.get('/', (req, res) => {
    res.json({
        message: 'SimpleStore API is running!',
        version: '1.0.0',
        environment: process.env.NODE_ENV || 'development',
        timestamp: new Date().toISOString(),
        database: cachedConnection ? 'connected' : 'disconnected',
        env_check: {
            mongodb_uri: !!process.env.MONGODB_URI,
            jwt_secret: !!process.env.JWT_SECRET,
            node_env: process.env.NODE_ENV,
        },
    });
});

// API info route
app.get('/api', (req, res) => {
    res.json({
        message: 'SimpleStore API',
        version: '1.0.0',
        status: 'operational',
        endpoints: ['/api/auth', '/api/products', '/api/orders', '/api/users', '/api/analytics'],
    });
});

// Simple test routes for debugging
app.get('/api/test', (req, res) => {
    res.json({
        message: 'Test endpoint working',
        timestamp: new Date().toISOString(),
        env: {
            node_env: process.env.NODE_ENV,
            mongodb_uri_exists: !!process.env.MONGODB_URI,
            jwt_secret_exists: !!process.env.JWT_SECRET,
        },
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        message: `Route ${req.originalUrl} not found`,
        availableRoutes: [
            '/',
            '/api',
            '/api/test',
            '/api/auth',
            '/api/products',
            '/api/orders',
            '/api/users',
            '/api/analytics',
        ],
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Express error:', err);
    res.status(500).json({
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
        timestamp: new Date().toISOString(),
    });
});

// Serverless function handler
module.exports = async (req, res) => {
    try {
        console.log(`Request: ${req.method} ${req.url}`);

        // Try to connect to database
        try {
            await connectToDatabase();
        } catch (dbError) {
            console.error('Database connection failed:', dbError);
            return res.status(500).json({
                message: 'Database connection failed',
                error: dbError.message,
                timestamp: new Date().toISOString(),
            });
        }

        // Handle the request
        return app(req, res);
    } catch (error) {
        console.error('Serverless function error:', error);

        return res.status(500).json({
            message: 'Serverless function crashed',
            error: error.message,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
            timestamp: new Date().toISOString(),
        });
    }
};
