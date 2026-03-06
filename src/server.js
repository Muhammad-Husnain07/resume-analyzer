const app = require('./app');
const config = require('./config');
const logger = require('./utils/logger');
const connectDB = require('./config/database');

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(config.env.port, () => {
      logger.info(`Server running in ${config.env.nodeEnv} mode on port ${config.env.port}`);
      logger.info(`API Documentation available at http://localhost:${config.env.port}/api-docs`);
    });

    process.on('unhandledRejection', (err) => {
      logger.error(`Unhandled Rejection: ${err.message}`);
      server.close(() => process.exit(1));
    });

    process.on('SIGTERM', () => {
      logger.info('SIGTERM received, shutting down gracefully');
      server.close(() => {
        logger.info('Process terminated');
        process.exit(0);
      });
    });

  } catch (error) {
    logger.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

startServer();
