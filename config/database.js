const mongoose = require('mongoose');
const logger = require('../utils/logger');

// Database connection options
const dbOptions = {
    // Connection settings
    maxPoolSize: 10, // Maintain up to 10 socket connections
    serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
    socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    bufferMaxEntries: 0, // Disable mongoose buffering
    bufferCommands: false, // Disable mongoose buffering

    // Replica set settings
    family: 4, // Use IPv4, skip trying IPv6

    // Additional settings for production
    ...(process.env.NODE_ENV === 'production' && {
        authSource: 'admin',
        ssl: true,
        sslValidate: false,
    }),
};

// Database connection function
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, dbOptions);

        logger.info(`MongoDB Connected: ${conn.connection.host}`);

        // Log database events
        mongoose.connection.on('connected', () => {
            logger.info('Mongoose connected to MongoDB');
        });

        mongoose.connection.on('error', (err) => {
            logger.error('Mongoose connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            logger.warn('Mongoose disconnected from MongoDB');
        });

        // Handle process termination
        process.on('SIGINT', async () => {
            await mongoose.connection.close();
            logger.info('Mongoose connection closed due to app termination');
            process.exit(0);
        });

        return conn;
    } catch (error) {
        logger.error('Database connection failed:', error);
        process.exit(1);
    }
};

// Database health check
const checkDBHealth = async () => {
    try {
        const state = mongoose.connection.readyState;
        const states = {
            0: 'disconnected',
            1: 'connected',
            2: 'connecting',
            3: 'disconnecting',
        };

        return {
            status: states[state],
            connected: state === 1,
        };
    } catch (error) {
        logger.error('Database health check failed:', error);
        return {
            status: 'error',
            connected: false,
            error: error.message,
        };
    }
};

module.exports = {
    connectDB,
    checkDBHealth,
};
