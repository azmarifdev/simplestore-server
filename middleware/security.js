const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');

// Security middleware
const securityMiddleware = [
    // Helmet for security headers
    helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                styleSrc: ["'self'", "'unsafe-inline'"],
                scriptSrc: ["'self'"],
                imgSrc: ["'self'", 'data:', 'https:'],
            },
        },
        crossOriginEmbedderPolicy: false,
    }),

    // Rate limiting
    rateLimit({
        windowMs: 15 * 60 * 1000, // 15 minutes
        max: 100, // limit each IP to 100 requests per windowMs
        message: {
            error: 'Too many requests from this IP, please try again later.',
        },
        standardHeaders: true,
        legacyHeaders: false,
    }),
];

// Performance middleware
const performanceMiddleware = [
    // Compression
    compression(),

    // Request logging
    morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'),
];

// API specific rate limiting
const apiRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 50, // limit each IP to 50 API requests per windowMs
    message: {
        error: 'Too many API requests from this IP, please try again later.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});

// Auth specific rate limiting (stricter)
const authRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 auth requests per windowMs
    message: {
        error: 'Too many authentication attempts, please try again later.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});

module.exports = {
    securityMiddleware,
    performanceMiddleware,
    apiRateLimit,
    authRateLimit,
};
