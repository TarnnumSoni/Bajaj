const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const apiRoutes = require('./routes/api.routes');
const globalErrorHandler = require('./middleware/errorHandler');
const AppError = require('./utils/appError');

const app = express();

// Security HTTP headers
app.use(helmet());

// Body parser, reading data from body into req.body
app.use(express.json({ limit: '10kb' }));

// CORS
app.use(cors());

// Routes
// Mounting at root to match requirements /bfhl and /health
app.use('/', apiRoutes);

// Handle unhandled routes
app.all('*', (req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global Error Handler
app.use(globalErrorHandler);

module.exports = app;
