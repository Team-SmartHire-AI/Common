import { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { COMMON_MESSAGES, ERROR_CODE, HTTP_STATUS } from "../../shared/constants";
import { AppError } from "../../shared/errors/app.error";
import { ApiResponse } from "../../shared/responses/api-response";

const statusCodes: Partial<Record<string, number>> = {
  [ERROR_CODE.NOT_FOUND]: HTTP_STATUS.NOT_FOUND,
  [ERROR_CODE.VALIDATION_ERROR]: HTTP_STATUS.BAD_REQUEST,
  [ERROR_CODE.CONFLICT]: HTTP_STATUS.CONFLICT,
  [ERROR_CODE.UNAUTHORIZED]: HTTP_STATUS.UNAUTHORIZED,
  [ERROR_CODE.FORBIDDEN]: HTTP_STATUS.FORBIDDEN
};

/**
 * Translates validation and known application errors into API responses.
 * Unexpected errors receive a generic HTTP 500 response to keep internal details private.
 *
 * @param error - Failure passed to Express by a route or middleware.
 * @param req - Request that triggered the error.
 * @param res - Sends the error status and JSON body.
 * @param next - Delegates the error when the response headers have already been sent.
 */
export const errorHandler: ErrorRequestHandler = (error,req,res,next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ZodError) {
    res.status(HTTP_STATUS.BAD_REQUEST).json(
      ApiResponse.error(
        COMMON_MESSAGES.INVALID_REQUEST_DATA,
        ERROR_CODE.VALIDATION_ERROR
      )
    );
    return;
  }

  if (error instanceof AppError) {
    const status = statusCodes[error.code];

    if (status) {
      res.status(status).json(
        ApiResponse.error(
          error.message,
          error.code
        )
      );
      return;
    }
  }

  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(
    ApiResponse.error(
      COMMON_MESSAGES.INTERNAL_SERVER_ERROR,
      ERROR_CODE.INTERNAL_ERROR
    )
  );
};
