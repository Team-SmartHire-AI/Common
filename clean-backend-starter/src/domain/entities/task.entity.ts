import { ValidationError } from "../../shared/errors/app.error";

export type TaskStatus = "PENDING" | "COMPLETED";

export class Task {
  private constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly description: string,
    public readonly status: TaskStatus,
    public readonly createdAt: Date
  ) {}

  static create(id: string, title: string, description: string): Task {
    if (title.trim().length < 3) {
      throw new ValidationError(
        "Task title must have at least 3 characters"
      );
    }

    return new Task(
      id,
      title.trim(),
      description.trim(),
      "PENDING",
      new Date()
    );
  }
}