import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { logger } from '../config/logger.js';
import { AppError } from '../errors/app.error.js';
import { sendError } from '../utils/api-response.js';

interface BodyParserSyntaxError extends SyntaxError {
  status?: number;
  type?: string;
}

function isMalformedJsonError(err: unknown): err is BodyParserSyntaxError {
  if (!(err instanceof SyntaxError)) {
    return false;
  }
  const syntaxErr = err as BodyParserSyntaxError;
  return syntaxErr.type === 'entity.parse.failed' || syntaxErr.status === 400;
}

export function errorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const requestId =
    typeof res.locals['requestId'] === 'string'
      ? res.locals['requestId']
      : res.getHeader('X-Request-Id');

  if (err instanceof AppError) {
    const logContext = {
      requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: err.statusCode,
      code: err.code,
    };

    if (err.statusCode >= 500) {
      logger.error({ ...logContext, err }, err.message);
    } else {
      logger.warn(logContext, err.message);
    }

    sendError(res, err.statusCode, err.message, err.code, err.details);
    return;
  }

  if (isMalformedJsonError(err)) {
    logger.warn(
      {
        requestId,
        method: req.method,
        path: req.originalUrl,
        statusCode: 400,
        code: 'INVALID_JSON',
      },
      'Malformed JSON request body',
    );
    sendError(res, 400, 'Malformed JSON in request body', 'INVALID_JSON');
    return;
  }

  if (err instanceof ZodError) {
    const details = err.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    }));
    logger.warn(
      {
        requestId,
        method: req.method,
        path: req.originalUrl,
        statusCode: 400,
        code: 'VALIDATION_ERROR',
      },
      'Validation failed',
    );
    sendError(res, 400, 'Validation failed', 'VALIDATION_ERROR', details);
    return;
  }

  logger.error(
    {
      err,
      requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: 500,
    },
    'Unexpected internal server error',
  );

  sendError(res, 500, 'Internal server error', 'INTERNAL_SERVER_ERROR');
}
