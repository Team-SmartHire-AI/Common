import { Task } from "../../domain/entities/task.entity";
import { IMapper } from "../interfaces/mapper.interface";
import { CreateTaskInput, TaskOutput } from "../dtos/task.dto";

export class TaskInputMapper
  implements IMapper<CreateTaskInput, CreateTaskInput> {

  /**
   * Normalizes the task text before domain validation.
   *
   * @param input - Task details supplied to the use case.
   * @returns A new input object with the title and description trimmed.
   */
  map(input: CreateTaskInput): CreateTaskInput {
    return {
      title: input.title.trim(),
      description: input.description.trim()
    };
  }
}

export class TaskOutputMapper
  implements IMapper<Task, TaskOutput> {

  /**
   * Selects the task fields exposed to callers.
   *
   * @param task - Domain entity returned by the repository.
   * @returns A task DTO with an ISO 8601 creation timestamp.
   */
  map(task: Task): TaskOutput {
    return {
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      createdAt: task.createdAt.toISOString()
    };
  }
}