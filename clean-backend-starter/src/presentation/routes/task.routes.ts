import { Router } from "express";
import { TaskController } from "../controllers/task.controller";

export function createTaskRoutes( controller: TaskController ) {
    
  const router = Router();

  router.post("/", controller.create);

  router.get("/:id", controller.getById);

  return router;
}