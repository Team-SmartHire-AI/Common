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
  /**
   * Wraps an operation's result in the standard success response.
   *
   * @param message - Summary of the completed operation.
   * @param data - Payload to expose to the client.
   * @returns A response body that preserves the payload's type.
   */
  static success<T>(message: string, data: T): SuccessResponse<T> {
    return {
      success: true,
      message,
      data
    };
  }

  /**
   * Builds the error response body independently of the HTTP status.
   *
   * @param message - Explanation safe to display to the client.
   * @param code - Machine-readable identifier for the failure.
   * @returns A failure response with the identifier under `error.code`.
   */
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
