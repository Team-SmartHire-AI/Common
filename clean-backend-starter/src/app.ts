import express from "express";

import { createContainer } from "./composition/container";
import { createTaskRoutes } from "./presentation/routes/task.routes";
import { requestLogger } from "./presentation/middlewares/request-logger";
import { errorHandler } from "./presentation/middlewares/error.middleware";

import { ITaskRepository } from "./domain/repositories/task.repository";
import { COMMON_MESSAGES, ERROR_CODE, HTTP_STATUS } from "./shared/constants";
import { ApiResponse } from "./shared/responses/api-response";
import { env } from "./infrastructure/config/env";

export function createApp(
  repository?: ITaskRepository
) {
  const app = express();

  app.get("/debug", (req, res) => {
    console.log("Debug endpoint reached");

    res.status(HTTP_STATUS.OK).json({
      message: COMMON_MESSAGES.EXPRESS_WORKING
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
    res.status(HTTP_STATUS.OK).json(
      ApiResponse.success(COMMON_MESSAGES.SERVICE_HEALTHY, {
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
    res.status(HTTP_STATUS.NOT_FOUND).json(
      ApiResponse.error(
        COMMON_MESSAGES.ROUTE_NOT_FOUND,
        ERROR_CODE.ROUTE_NOT_FOUND
      )
    );
  });

  app.use(errorHandler);

  return app;
}
