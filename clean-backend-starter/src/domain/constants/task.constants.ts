export const TASK_STATUS = {
  PENDING: "PENDING",
  COMPLETED: "COMPLETED"
} as const;

export const TASK_RULES = {
  MIN_TITLE_LENGTH: 3
} as const;

export const TASK_VALIDATION_MESSAGES = {
  TITLE_TOO_SHORT: `Task title must have at least ${TASK_RULES.MIN_TITLE_LENGTH} characters`
} as const;
