const mongoose = require('mongoose');

// Health check handler
const healthHandler = async (req, res) => {
    const { method } = req;

    if (method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const health = {
            status: 'ok',
            timestamp: new Date().toISOString(),
            environment: process.env.NODE_ENV || 'development',
            database: {
                status: 'disconnected',
                readyState: mongoose.connection.readyState,
                readyStates: {
                    0: 'disconnected',
                    1: 'connected',
                    2: 'connecting',
                    3: 'disconnecting',
                },
            },
        };

        // Check database connection
        if (mongoose.connection.readyState === 1) {
            health.database.status = 'connected';

            // Test database with a simple query
            try {
                await mongoose.connection.db.admin().ping();
                health.database.ping = 'success';
            } catch (pingError) {
                health.database.ping = 'failed';
                health.database.pingError = pingError.message;
            }
        }

        const statusCode = health.database.status === 'connected' ? 200 : 503;

        return res.status(statusCode).json(health);
    } catch (error) {
        console.error('Health check error:', error);
        return res.status(500).json({
            status: 'error',
            timestamp: new Date().toISOString(),
            error: error.message,
        });
    }
};

module.exports = healthHandler;
