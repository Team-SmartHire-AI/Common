import { Router } from 'express';
import { API_ROUTES } from '../constants/index.js';
import type { ExampleController } from '../controllers/example.controller.js';
import { createExampleRouter } from './example.routes.js';

export function createApiRouter(exampleController: ExampleController): Router {
  const router = Router();

  router.use(API_ROUTES.EXAMPLES, createExampleRouter(exampleController));

  return router;
}
