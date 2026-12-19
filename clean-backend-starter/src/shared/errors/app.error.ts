import { COMMON_MESSAGES, ERROR_CODE } from "../constants";

export class AppError extends Error {
  /**
   * Describes an application failure that the HTTP middleware can translate.
   *
   * @param code - Application error code used to look up the HTTP status.
   * @param message - Client-facing explanation for a recognized error code.
   */
  constructor(
    public readonly code: string,
    message: string
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class NotFoundError extends AppError {
  /**
   * Signals that the requested resource could not be found.
   *
   * @param message - Optional explanation identifying the missing resource.
   */
  constructor(message: string = COMMON_MESSAGES.RESOURCE_NOT_FOUND) {
    super(ERROR_CODE.NOT_FOUND, message);
  }
}

export class ValidationError extends AppError {
  /**
   * Signals that input violates a validation rule.
   *
   * @param message - Optional explanation of the rule the input must satisfy.
   */
  constructor(message: string = COMMON_MESSAGES.INVALID_INPUT) {
    super(ERROR_CODE.VALIDATION_ERROR, message);
  }
}

export class ConflictError extends AppError {
  /**
   * Signals a conflict with existing data, such as a duplicate resource.
   *
   * @param message - Optional explanation of the conflict for the client.
   */
  constructor(message: string = COMMON_MESSAGES.RESOURCE_ALREADY_EXISTS) {
    super(ERROR_CODE.CONFLICT, message);
  }
}
