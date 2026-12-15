import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { logger } from '../config/logger.js';

export function requestLoggerMiddleware(req: Request, res: Response, next: NextFunction): void {
  const incomingRequestId = req.header('x-request-id');
  const requestId =
    incomingRequestId && incomingRequestId.trim().length > 0 && incomingRequestId.length <= 128
      ? incomingRequestId.trim()
      : randomUUID();

  res.setHeader('X-Request-Id', requestId);
  res.locals['requestId'] = requestId;

  const startTime = process.hrtime.bigint();

  res.on('finish', () => {
    const durationMs = Number(process.hrtime.bigint() - startTime) / 1_000_000;
    const roundedDurationMs = Math.round(durationMs * 100) / 100;

    const logPayload = {
      requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: roundedDurationMs,
    };

    if (res.statusCode >= 500) {
      logger.error(logPayload, 'HTTP request failed');
    } else if (res.statusCode >= 400) {
      logger.warn(logPayload, 'HTTP request completed with client error');
    } else {
      logger.info(logPayload, 'HTTP request completed');
    }
  });

  next();
}
