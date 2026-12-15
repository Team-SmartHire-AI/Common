import { Task } from "../../domain/entities/task.entity";
import { ITaskRepository } from "../../domain/repositories/task.repository";
import { NotFoundError } from "../../shared/errors/app.error";
import { IUseCase } from "../interfaces/use-case.interface";
import { IMapper } from "../interfaces/mapper.interface";
import { GetTaskInput, TaskOutput } from "../dtos/task.dto";

export class GetTaskUseCase
  implements IUseCase<GetTaskInput, TaskOutput> {

  constructor(
    private readonly repository: ITaskRepository,
    private readonly mapper: IMapper<Task, TaskOutput>
  ) {}

  async execute( input: GetTaskInput ): Promise<TaskOutput> {

    const task = await this.repository.findById(
      input.id
    );

    if (!task) {
      throw new NotFoundError("Task not found");
    }

    return this.mapper.map(task);
  }
}