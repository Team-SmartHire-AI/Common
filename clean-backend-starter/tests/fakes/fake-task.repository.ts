import { Task } from "../../src/domain/entities/task.entity";
import { ITaskRepository } from "../../src/domain/repositories/task.repository";

export class FakeTaskRepository
  implements ITaskRepository {

  public tasks: Task[] = [];

  /**
   * Records a write so tests can inspect the tasks a use case saved.
   *
   * @param task - Task to append to the fake store.
   * @returns The same task instance.
   */
  async create(task: Task): Promise<Task> {
    this.tasks.push(task);
    return task;
  }

  /**
   * Searches the tasks recorded by the test.
   *
   * @param id - Task identifier to match.
   * @returns The first matching task or `null` when none matches.
   */
  async findById(id: string): Promise<Task | null> {
    return this.tasks.find(
      task => task.id === id
    ) ?? null;
  }

  /**
   * Exposes all tasks recorded by the fake repository.
   *
   * @returns The backing array, so mutations also affect later lookups.
   */
  async find(): Promise<Task[] | null> {
      return this.tasks
  }
}