import { Router } from "express";
import { TaskController } from "../controllers/task.controller";

/**
 * Registers the task creation and lookup routes.
 *
 * @param controller - Handles requests for the task resource.
 * @returns An Express router with `POST /` and `GET /:id` handlers.
 */
export function createTaskRoutes( controller: TaskController ) {
    
  const router = Router();

  router.post("/", controller.create);

  router.get("/:id", controller.getById);

  return router;
}