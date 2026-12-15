import { Task } from "../../domain/entities/task.entity";
import { IMapper } from "../interfaces/mapper.interface";
import { CreateTaskInput, TaskOutput } from "../dtos/task.dto";

export class TaskInputMapper
  implements IMapper<CreateTaskInput, CreateTaskInput> {

  map(input: CreateTaskInput): CreateTaskInput {
    return {
      title: input.title.trim(),
      description: input.description.trim()
    };
  }
}

export class TaskOutputMapper
  implements IMapper<Task, TaskOutput> {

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