import { Request, Response, NextFunction } from "express";

import { IUseCase } from "../../application/interfaces/use-case.interface";
import { IMapper } from "../../application/interfaces/mapper.interface";

import { CreateTaskInput, GetTaskInput, TaskOutput } from "../../application/dtos/task.dto";

import { HTTP_STATUS, TASK_MESSAGES } from "../../shared/constants";
import { ApiResponse } from "../../shared/responses/api-response";
import { createTaskSchema, getTaskSchema } from "../validators/task.schema";

export class TaskController {
  constructor(
    private readonly createTaskUseCase:
      IUseCase<CreateTaskInput, TaskOutput>,

    private readonly getTaskUseCase:
      IUseCase<GetTaskInput, TaskOutput>,

    private readonly inputMapper:
      IMapper<CreateTaskInput, CreateTaskInput>
  ) {}

  create = async ( req: Request, res: Response, next: NextFunction ) => {
    try {
      const validated = createTaskSchema.parse(req.body);

      const input = this.inputMapper.map(validated);

      const result = await this.createTaskUseCase.execute(
        input
      );

      res.status(HTTP_STATUS.CREATED).json(
        ApiResponse.success(TASK_MESSAGES.CREATED, result)
      );
    } catch (error) {
      next(error);
    }
  };

  getById = async ( req: Request, res: Response, next: NextFunction ) => {
    try {
      const params = getTaskSchema.parse(req.params);

      const input: GetTaskInput = {
        id: params.id
      };

      const result = await this.getTaskUseCase.execute(
        input
      );

      res.status(HTTP_STATUS.OK).json(
        ApiResponse.success(TASK_MESSAGES.FOUND, result)
      );
    } catch (error) {
      next(error);
    }
  };
}
