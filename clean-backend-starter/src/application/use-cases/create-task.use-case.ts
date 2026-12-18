import { Task } from "../../domain/entities/task.entity";
import { ITaskRepository } from "../../domain/repositories/task.repository";
import { IUseCase } from "../interfaces/use-case.interface";
import { IMapper } from "../interfaces/mapper.interface";
import { CreateTaskInput, TaskOutput } from "../dtos/task.dto";

export class CreateTaskUseCase
  implements IUseCase<CreateTaskInput, TaskOutput> {

  constructor(
    private readonly repository: ITaskRepository,
    private readonly inputMapper: IMapper<CreateTaskInput, CreateTaskInput>,
    private readonly outputMapper: IMapper<Task, TaskOutput>,
    private readonly generateId: () => string
  ) {}

  async execute(input: CreateTaskInput): Promise<TaskOutput> {
    const { title, description } = this.inputMapper.map(input);
    const task = Task.create(
      this.generateId(),
      title,
      description
    );

    const savedTask = await this.repository.create(task);

    return this.outputMapper.map(savedTask);
  }
}
