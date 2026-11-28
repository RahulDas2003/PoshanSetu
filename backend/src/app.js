import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import authRoutes from './routes/auth.route.js';
import foodRoutes from './routes/food.route.js';
import mealRoutes from './routes/meal.route.js';
import dashboardRoutes from './routes/dashboard.route.js';
import aiRoutes from './routes/ai.route.js';
import childRoutes from './routes/child.route.js';

import errorHandler from './middlewares/errorHandler.middleware.js';
import connectDB from './config/db.js';

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Vercel invokes the exported Express app without running server.js, so ensure
// the database is connected for each serverless instance before handling APIs.
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: '🍎 SmartAI Nutrition API is healthy!',
        timestamp: new Date().toISOString()
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/children', childRoutes);

app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
});

app.use(errorHandler);

export default app;
