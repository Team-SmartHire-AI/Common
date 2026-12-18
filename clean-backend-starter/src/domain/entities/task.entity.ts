import { ValidationError } from "../../shared/errors/app.error";
import { TASK_RULES, TASK_STATUS, TASK_VALIDATION_MESSAGES } from "../constants/task.constants";

export type TaskStatus = typeof TASK_STATUS[keyof typeof TASK_STATUS];

export class Task {
  /**
   * Initializes a task with values prepared by the factory.
   *
   * @param id - Task identifier.
   * @param title - Validated, trimmed title.
   * @param description - Trimmed task description.
   * @param status - Initial task status.
   * @param createdAt - Time of creation.
   */
  private constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly description: string,
    public readonly status: TaskStatus,
    public readonly createdAt: Date
  ) {}

  /**
   * Creates a pending task with the current timestamp.
   *
   * @param id - Identifier assigned by the caller.
   * @param title - Title to trim and validate.
   * @param description - Description to trim.
   * @returns A new task with normalized text.
   * @throws {ValidationError} If the trimmed title is shorter than TASK_RULES.MIN_TITLE_LENGTH.
   */
  static create(id: string, title: string, description: string): Task {
    if (title.trim().length < TASK_RULES.MIN_TITLE_LENGTH) {
      throw new ValidationError(TASK_VALIDATION_MESSAGES.TITLE_TOO_SHORT);
    }

    return new Task(
      id,
      title.trim(),
      description.trim(),
      TASK_STATUS.PENDING,
      new Date()
    );
  }
}
