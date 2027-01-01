const express = require('express');
const app = express();
const cors = require('cors');
const apiLimiter = require('./middleware/ratelimiter');
const authRoutes = require('./routes/auth.routes');
const healthRoutes = require('./routes/health.routes');

app.use(express.json());
app.use(apiLimiter); // Apply rate limiting middleware
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:5175'
    ],
    credentials: true
}));    

app.use('/api/auth', authRoutes);
app.use('/api/health', healthRoutes);

module.exports = app;