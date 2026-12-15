import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { createContainer, type AppContainer } from './container.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import { notFoundMiddleware } from './middlewares/not-found.middleware.js';
import { requestLoggerMiddleware } from './middlewares/request-logger.middleware.js';
import { createHealthRouter } from './routes/health.routes.js';
import { createApiRouter } from './routes/index.js';

export function createApp(container: AppContainer = createContainer()): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(
    cors({
      origin: env.corsOrigins.includes('*') ? '*' : env.corsOrigins,
    }),
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.get('/favicon.ico', (_req, res) => {
    res.status(204).end();
  });
  app.use(requestLoggerMiddleware);

  app.use('/health', createHealthRouter(container.healthController));
  app.use('/api/v1', createApiRouter(container.exampleController));

  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
}
