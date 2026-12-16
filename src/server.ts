import type { Server } from 'node:http';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { APP_LIMITS, LOG_MESSAGES } from './constants/index.js';

const app = createApp();
const server: Server = app.listen(env.port, () => {
  logger.info(
    {
      port: env.port,
      environment: env.nodeEnv,
    },
    LOG_MESSAGES.SERVER_STARTED,
  );
});

let isShuttingDown = false;

function gracefulShutdown(signal: string): void {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;

  logger.info({ signal }, LOG_MESSAGES.SERVER_SHUTDOWN_SIGNAL);

  const forceExitTimer = setTimeout(() => {
    logger.error(
      { timeoutMs: APP_LIMITS.SHUTDOWN_TIMEOUT_MS },
      LOG_MESSAGES.SERVER_SHUTDOWN_FORCED,
    );
    process.exit(1);
  }, APP_LIMITS.SHUTDOWN_TIMEOUT_MS);

  forceExitTimer.unref();

  server.close((err) => {
    clearTimeout(forceExitTimer);
    if (err) {
      logger.error({ err }, LOG_MESSAGES.SERVER_CLOSE_ERROR);
      process.exit(1);
    }

    logger.info(LOG_MESSAGES.SERVER_CLOSED);
    process.exit(0);
  });
}

server.on('error', (err) => {
  logger.fatal({ err, port: env.port }, LOG_MESSAGES.SERVER_START_FAILED);
  process.exit(1);
});

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

process.on('unhandledRejection', (reason) => {
  logger.error({ err: reason }, LOG_MESSAGES.UNHANDLED_REJECTION);
});

process.on('uncaughtException', (err) => {
  logger.fatal({ err }, LOG_MESSAGES.UNCAUGHT_EXCEPTION);
  gracefulShutdown('UNCAUGHT_EXCEPTION');
});
