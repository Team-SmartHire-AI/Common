import { Request, Response, NextFunction } from "express";

import { z } from "zod";

import { IUseCase } from "../../application/interfaces/use-case.interface";
import { IMapper } from "../../application/interfaces/mapper.interface";

import { CreateTaskInput, GetTaskInput, TaskOutput } from "../../application/dtos/task.dto";

import { ApiResponse } from "../../shared/responses/api-response";

const createTaskSchema = z.object({
  title: z.string().trim().min(3),
  description: z.string().default("")
}).strict();

const getTaskSchema = z.object({
  id: z.string().uuid()
});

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

      res.status(201).json(
        ApiResponse.success(
          "Task created successfully",
          result
        )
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

      res.status(200).json(
        ApiResponse.success("Task found", result)
      );
    } catch (error) {
      next(error);
    }
  };
}