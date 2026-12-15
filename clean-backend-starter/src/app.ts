import express from "express";

import { createContainer } from "./composition/container";
import { createTaskRoutes } from "./presentation/routes/task.routes";
import { requestLogger } from "./presentation/middlewares/request-logger";
import { errorHandler } from "./presentation/middlewares/error.middleware";

import { ITaskRepository } from "./domain/repositories/task.repository";
import { ApiResponse } from "./shared/responses/api-response";
import { env } from "./infrastructure/config/env";

export function createApp(
  repository?: ITaskRepository
) {
  const app = express();

  app.get("/debug", (req, res) => {
  console.log("Debug endpoint reached");

  res.status(200).json({
    message: "Express is working"
  });
});

  const { taskController } = createContainer(
    repository
  );

  app.disable("x-powered-by");

  app.use(requestLogger);

  app.use(express.json({
    limit: "100kb"
  }));

  app.get("/health", (req, res) => {
    res.status(200).json(
      ApiResponse.success("Service is healthy", {
        status: "UP",
        service: env.SERVICE_NAME,
        uptime: process.uptime()
      })
    );
  });

  app.use(
    "/api/v1/tasks",
    createTaskRoutes(taskController)
  );

  app.use((req, res) => {
    res.status(404).json(
      ApiResponse.error(
        "Route not found",
        "ROUTE_NOT_FOUND"
      )
    );
  });

  app.use(errorHandler);

  return app;
}