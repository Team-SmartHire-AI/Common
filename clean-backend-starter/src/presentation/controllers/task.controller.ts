import { Request, Response, NextFunction } from "express";

import { IUseCase } from "../../application/interfaces/use-case.interface";
import { CreateTaskInput, GetTaskInput, TaskOutput } from "../../application/dtos/task.dto";

import { HTTP_STATUS, TASK_MESSAGES } from "../../shared/constants";
import { ApiResponse } from "../../shared/responses/api-response";
import { createTaskSchema, getTaskSchema } from "../validators/task.schema";

export class TaskController {
  /**
   * Connects the HTTP handlers to the task use cases.
   *
   * @param createTaskUseCase - Creates a task from validated input.
   * @param getTaskUseCase - Looks up a task by its ID.
   */
  constructor(
    private readonly createTaskUseCase:
      IUseCase<CreateTaskInput, TaskOutput>,

    private readonly getTaskUseCase:
      IUseCase<GetTaskInput, TaskOutput>
  ) {}

  /**
   * Validates the request body and delegates task creation to the application layer.
   *
   * @param req - Request containing the title and optional description.
   * @param res - Sends the created task with HTTP 201.
   * @param next - Forwards validation and creation errors to the error middleware.
   * @returns A promise that resolves after sending the response or forwarding an error.
   */
  create = async ( req: Request, res: Response, next: NextFunction ) => {
    try {
      const input = createTaskSchema.parse(req.body);
      const result = await this.createTaskUseCase.execute(input);

      res.status(HTTP_STATUS.CREATED).json(
        ApiResponse.success(TASK_MESSAGES.CREATED, result)
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * Validates the task ID and retrieves the matching task.
   *
   * @param req - Request with a UUID in the `id` route parameter.
   * @param res - Sends the matching task with HTTP 200.
   * @param next - Forwards validation and lookup errors to the error middleware.
   * @returns A promise that resolves after sending the response or forwarding an error.
   */
  getById = async ( req: Request, res: Response, next: NextFunction ) => {
    try {
      const input = getTaskSchema.parse(req.params);
      const result = await this.getTaskUseCase.execute(input);

      res.status(HTTP_STATUS.OK).json(
        ApiResponse.success(TASK_MESSAGES.FOUND, result)
      );
    } catch (error) {
      next(error);
    }
  };
}
