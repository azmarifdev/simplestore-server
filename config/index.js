const path = require('path');
const logger = require('../utils/logger');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// Configuration object
const config = {
    // Server configuration
    server: {
        port: parseInt(process.env.PORT) || 5000,
        host: process.env.HOST || 'localhost',
        environment: process.env.NODE_ENV || 'development',
    },

    // Database configuration
    database: {
        uri: process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce',
        options: {
            maxPoolSize: parseInt(process.env.DB_MAX_POOL_SIZE) || 10,
            serverSelectionTimeoutMS: parseInt(process.env.DB_TIMEOUT) || 5000,
        },
    },

    // JWT configuration
    jwt: {
        secret: process.env.JWT_SECRET || 'fallback-secret-key',
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
        refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
    },

    // Security configuration
    security: {
        bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS) || 12,
        rateLimitWindow: parseInt(process.env.RATE_LIMIT_WINDOW) || 15 * 60 * 1000,
        rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX) || 100,
    },

    // CORS configuration
    cors: {
        origin: process.env.CORS_ORIGIN
            ? process.env.CORS_ORIGIN.split(',')
            : ['http://localhost:3000', 'http://localhost:4000'],
        credentials: true,
        optionsSuccessStatus: 200,
    },

    // File upload configuration
    upload: {
        maxSize: parseInt(process.env.UPLOAD_MAX_SIZE) || 5 * 1024 * 1024, // 5MB
        allowedTypes: process.env.UPLOAD_ALLOWED_TYPES
            ? process.env.UPLOAD_ALLOWED_TYPES.split(',')
            : ['image/jpeg', 'image/png', 'image/webp'],
    },

    // Email configuration (if needed)
    email: {
        host: process.env.EMAIL_HOST,
        port: parseInt(process.env.EMAIL_PORT) || 587,
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
        from: process.env.EMAIL_FROM || 'noreply@simplestore.com',
    },

    // API configuration
    api: {
        prefix: process.env.API_PREFIX || '/api',
        version: process.env.API_VERSION || 'v1',
        timeout: parseInt(process.env.API_TIMEOUT) || 30000,
    },

    // Logging configuration
    logging: {
        level: process.env.LOG_LEVEL || 'info',
        file: process.env.LOG_FILE === 'true',
        console: process.env.NODE_ENV !== 'production',
    },
};

// Validate required configuration
const validateConfig = () => {
    const required = ['MONGO_URI', 'JWT_SECRET'];

    const missing = required.filter((key) => !process.env[key]);

    if (missing.length > 0) {
        logger.error(`Missing required environment variables: ${missing.join(', ')}`);
        process.exit(1);
    }

    // Warn about default values in production
    if (process.env.NODE_ENV === 'production') {
        if (process.env.JWT_SECRET === 'fallback-secret-key') {
            logger.warn('Using fallback JWT secret in production!');
        }
    }
};

// Initialize configuration
const initConfig = () => {
    validateConfig();

    logger.info('Configuration loaded successfully', {
        environment: config.server.environment,
        port: config.server.port,
        database: config.database.uri.replace(/\/\/.*@/, '//***:***@'), // Hide credentials
    });

    return config;
};

module.exports = {
    config: initConfig(),
    validateConfig,
};
