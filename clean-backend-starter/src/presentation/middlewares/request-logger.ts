import pinoHttp from "pino-http";
import { randomUUID } from "node:crypto";
import { logger } from "../../infrastructure/logging/logger";

export const requestLogger = pinoHttp({
  logger,

  genReqId: (req, res) => {
    const requestId = randomUUID();

    res.setHeader("X-Request-ID", requestId);

    return requestId;
  },

  serializers: {
    req: (req) => ({
      id: req.id,
      method: req.method
    }),

    res: (res) => ({
      statusCode: res.statusCode
    }),

    err: () => ({
      message: "Request failed"
    })
  },

  customSuccessObject: (req, res, log) => ({
    ...log,
    requestId: req.id,
    outcome: res.statusCode < 400
      ? "SUCCESS"
      : "FAILURE"
  }),

  customErrorObject: (req, res, err, log) => ({
    ...log,
    requestId: req.id,
    outcome: "FAILURE"
  }),

  customLogLevel: (req, res, err) => {
    if (err || res.statusCode >= 500) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  }
});