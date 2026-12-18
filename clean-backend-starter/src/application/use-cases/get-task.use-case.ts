import { Task } from "../../domain/entities/task.entity";
import { ITaskRepository } from "../../domain/repositories/task.repository";
import { TASK_MESSAGES } from "../../shared/constants";
import { NotFoundError } from "../../shared/errors/app.error";
import { IUseCase } from "../interfaces/use-case.interface";
import { IMapper } from "../interfaces/mapper.interface";
import { GetTaskInput, TaskOutput } from "../dtos/task.dto";

export class GetTaskUseCase
  implements IUseCase<GetTaskInput, TaskOutput> {

  /**
   * Configures task lookup.
   *
   * @param repository - Looks up tasks by identifier.
   * @param mapper - Converts a matching task to a DTO.
   */
  constructor(
    private readonly repository: ITaskRepository,
    private readonly mapper: IMapper<Task, TaskOutput>
  ) {}

  /**
   * Retrieves a task by its identifier.
   *
   * @param input - Identifies the requested task.
   * @returns A promise that resolves to the matching task DTO.
   * @throws {NotFoundError} If the repository has no task with that ID.
   */
  async execute( input: GetTaskInput ): Promise<TaskOutput> {

    const task = await this.repository.findById(
      input.id
    );

    if (!task) {
      throw new NotFoundError(TASK_MESSAGES.NOT_FOUND);
    }

    return this.mapper.map(task);
  }
}
