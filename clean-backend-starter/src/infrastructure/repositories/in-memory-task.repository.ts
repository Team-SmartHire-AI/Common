import { Task } from "../../domain/entities/task.entity";
import { ITaskRepository } from "../../domain/repositories/task.repository";

export class InMemoryTaskRepository
  implements ITaskRepository {

  private readonly tasks = new Map<string, Task>();

  /**
   * Stores a task by ID, replacing any existing entry with the same ID.
   *
   * @param task - Task to keep in memory for this repository instance.
   * @returns The stored task.
   */
  async create(task: Task): Promise<Task> {
    this.tasks.set(task.id, task);
    return task;
  }

  /**
   * Looks up a task in this repository's in-memory store.
   *
   * @param id - Unique identifier of the requested task.
   * @returns The stored task or `null` if the ID is unknown.
   */
  async findById(id: string): Promise<Task | null> {
    return this.tasks.get(id) ?? null;
  }

  /**
   * Lists the stored tasks in insertion order.
   *
   * @returns A new array of tasks, empty when the store has no entries.
   */
  async find(): Promise<Task[] | null> {
      return [...this.tasks.values()]
  }
}