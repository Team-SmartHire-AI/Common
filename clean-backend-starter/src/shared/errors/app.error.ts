import { COMMON_MESSAGES, ERROR_CODE } from "../constants";

export class AppError extends Error {
  constructor(public readonly code: string, message: string) {
    super(message);
    this.name = "AppError";
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = COMMON_MESSAGES.RESOURCE_NOT_FOUND) {
    super(ERROR_CODE.NOT_FOUND, message);
  }
}

export class ValidationError extends AppError {
  constructor(message: string = COMMON_MESSAGES.INVALID_INPUT) {
    super(ERROR_CODE.VALIDATION_ERROR, message);
  }
}

export class ConflictError extends AppError {
  constructor(message: string = COMMON_MESSAGES.RESOURCE_ALREADY_EXISTS) {
    super(ERROR_CODE.CONFLICT, message);
  }
}
