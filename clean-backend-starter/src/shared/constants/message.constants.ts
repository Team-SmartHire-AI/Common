export const COMMON_MESSAGES = {
  RESOURCE_NOT_FOUND: "Resource not found",
  INVALID_INPUT: "Invalid input",
  RESOURCE_ALREADY_EXISTS: "Resource already exists",
  INVALID_REQUEST_DATA: "Invalid request data",
  INTERNAL_SERVER_ERROR: "Internal server error",
  ROUTE_NOT_FOUND: "Route not found",
  SERVICE_HEALTHY: "Service is healthy",
  REQUEST_FAILED: "Request failed",
  EXPRESS_WORKING: "Express is working"
} as const;

export const TASK_MESSAGES = {
  CREATED: "Task created successfully",
  FOUND: "Task found",
  NOT_FOUND: "Task not found"
} as const;
