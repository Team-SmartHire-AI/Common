import { Task } from "../../domain/entities/task.entity";
import { ITaskRepository } from "../../domain/repositories/task.repository";
import { IUseCase } from "../interfaces/use-case.interface";
import { IMapper } from "../interfaces/mapper.interface";
import { CreateTaskInput, TaskOutput } from "../dtos/task.dto";

export class CreateTaskUseCase
  implements IUseCase<CreateTaskInput, TaskOutput> {

  /**
   * Configures task creation.
   *
   * @param repository - Stores newly created tasks.
   * @param inputMapper - Normalizes task details before entity creation.
   * @param outputMapper - Converts the saved entity to a task DTO.
   * @param generateId - Supplies an identifier for each new task.
   */
  constructor(
    private readonly repository: ITaskRepository,
    private readonly inputMapper: IMapper<CreateTaskInput, CreateTaskInput>,
    private readonly outputMapper: IMapper<Task, TaskOutput>,
    private readonly generateId: () => string
  ) {}

  /**
   * Normalizes the input, creates a task and saves it.
   *
   * @param input - Title and description for the new task.
   * @returns A promise that resolves to the saved task DTO.
   * @throws {ValidationError} If the trimmed title is too short.
   */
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
