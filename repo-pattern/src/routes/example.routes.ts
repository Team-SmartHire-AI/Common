import { Router } from 'express';
import type { ExampleController } from '../controllers/example.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { exampleIdParamSchema } from '../validators/example.validator.js';

export function createExampleRouter(exampleController: ExampleController): Router {
  const router = Router();

  router.get('/', exampleController.getAllExamples);
  router.get('/:id', validate({ params: exampleIdParamSchema }), exampleController.getExampleById);

  return router;
}
