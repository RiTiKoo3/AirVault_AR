const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

router.get('/', (req, res) => {
    const isDBConnected =
        mongoose.connection.readyState === 1;

    res.status(isDBConnected ? 200 : 503).json({
        success: isDBConnected,
        status: isDBConnected ? 'healthy' : 'unhealthy',
        database: isDBConnected ? 'connected' : 'disconnected',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

module.exports = router;