const config = require('./config/config');
const app = require('./app');

// Handle uncaught exceptions
process.on('uncaughtException', err => {
    console.log('UNCAUGHT EXCEPTION 💥 Shutting down...');
    console.log(err.name, err.message);
    process.exit(1);
});

// Conditionally listen if running directly (dev/prod server)
// Vercel will import 'app' and handle listening itself
if (require.main === module) {
    const server = app.listen(config.port, () => {
        console.log(`App running on port ${config.port}...`);
    });

    // Handle unhandled rejections
    process.on('unhandledRejection', err => {
        console.log('UNHANDLED REJECTION 💥 Shutting down...');
        console.log(err.name, err.message);
        server.close(() => {
            process.exit(1);
        });
    });
}

module.exports = app;
