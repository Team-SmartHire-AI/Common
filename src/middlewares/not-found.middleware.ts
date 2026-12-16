import type { NextFunction, Request, Response } from 'express';
import { ERROR_CODES, RESPONSE_MESSAGES } from '../constants/index.js';
import { AppError } from '../errors/app.error.js';

export function notFoundMiddleware(req: Request, _res: Response, next: NextFunction): void {
  next(
    AppError.notFound(
      RESPONSE_MESSAGES.routeNotFound(req.method, req.originalUrl),
      ERROR_CODES.NOT_FOUND,
    ),
  );
}
