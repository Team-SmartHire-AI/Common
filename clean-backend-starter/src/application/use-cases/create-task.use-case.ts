import { Task } from "../../domain/entities/task.entity";
import { ITaskRepository } from "../../domain/repositories/task.repository";
import { IUseCase } from "../interfaces/use-case.interface";
import { IMapper } from "../interfaces/mapper.interface";
import { CreateTaskInput, TaskOutput } from "../dtos/task.dto";

export class CreateTaskUseCase
  implements IUseCase<CreateTaskInput, TaskOutput> {

  constructor(
    private readonly repository: ITaskRepository,
    private readonly mapper: IMapper<Task, TaskOutput>,
    private readonly generateId: () => string
  ) {}

  async execute( input: CreateTaskInput ): Promise<TaskOutput> {

    const task = Task.create(
      this.generateId(),
      input.title,
      input.description
    );

    const savedTask = await this.repository.create(task);

    return this.mapper.map(savedTask);
  }
}