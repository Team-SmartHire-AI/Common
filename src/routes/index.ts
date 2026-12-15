import { Router } from 'express';
import type { ExampleController } from '../controllers/example.controller.js';
import { createExampleRouter } from './example.routes.js';

export function createApiRouter(exampleController: ExampleController): Router {
  const router = Router();

  router.use('/examples', createExampleRouter(exampleController));

  return router;
}
