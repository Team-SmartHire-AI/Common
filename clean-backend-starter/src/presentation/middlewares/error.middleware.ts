import { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../../shared/errors/app.error";
import { ApiResponse } from "../../shared/responses/api-response";

const statusCodes: Record<string, number> = {
  NOT_FOUND: 404,
  VALIDATION_ERROR: 400,
  CONFLICT: 409,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403
};

export const errorHandler: ErrorRequestHandler = (error,req,res,next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ZodError) {
    res.status(400).json(
      ApiResponse.error(
        "Invalid request data",
        "VALIDATION_ERROR"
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

  res.status(500).json(
    ApiResponse.error(
      "Internal server error",
      "INTERNAL_ERROR"
    )
  );
};