import { Task } from "../../src/domain/entities/task.entity";
import { ITaskRepository } from "../../src/domain/repositories/task.repository";

export class FakeTaskRepository
  implements ITaskRepository {

  public tasks: Task[] = [];

  async create(task: Task): Promise<Task> {
    this.tasks.push(task);
    return task;
  }

  async findById(id: string): Promise<Task | null> {
    return this.tasks.find(
      task => task.id === id
    ) ?? null;
  }

  async find(): Promise<Task[] | null> {
      return this.tasks
  }
}