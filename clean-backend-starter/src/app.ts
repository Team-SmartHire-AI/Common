import express from "express";

import { createContainer } from "./composition/container";
import { createTaskRoutes } from "./presentation/routes/task.routes";
import { requestLogger } from "./presentation/middlewares/request-logger";
import { errorHandler } from "./presentation/middlewares/error.middleware";

import { ITaskRepository } from "./domain/repositories/task.repository";
import { COMMON_MESSAGES, ERROR_CODE, HTTP_STATUS } from "./shared/constants";
import { ApiResponse } from "./shared/responses/api-response";
import { env } from "./infrastructure/config/env";

/**
 * Configures the Express routes, request logging, and error handling.
 *
 * @param repository - Optional task store to use in place of the in-memory default.
 * @returns An Express app ready for testing or binding to a port.
 */
export function createApp(
  repository?: ITaskRepository
) {
  const app = express();

  /**
   * Responds before the request logger and JSON parser run so the debug
   * endpoint can confirm that requests reach Express.
   */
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

  /**
   * Reports service identity and process uptime for liveness checks.
   * This endpoint does not query the task repository.
   */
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

  /**
   * Returns ROUTE_NOT_FOUND for unmatched requests so clients can
   * distinguish an unknown route from a missing task.
   */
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
