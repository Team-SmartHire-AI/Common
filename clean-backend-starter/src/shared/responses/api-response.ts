export interface SuccessResponse<T> {
  success: true;
  message: string;
  data: T;
}

export interface ErrorResponse {
  success: false;
  message: string;
  error: {
    code: string;
  };
}

export class ApiResponse {
  static success<T>(message: string, data: T): SuccessResponse<T> {
    return {
      success: true,
      message,
      data
    };
  }

  static error(message: string, code: string): ErrorResponse {
    return {
      success: false,
      message,
      error: {
        code
      }
    };
  }
}