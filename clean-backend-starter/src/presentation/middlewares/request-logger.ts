import pinoHttp from "pino-http";
import { randomUUID } from "node:crypto";
import { logger } from "../../infrastructure/logging/logger";
import { COMMON_MESSAGES, HTTP_STATUS } from "../../shared/constants";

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
      message: COMMON_MESSAGES.REQUEST_FAILED
    })
  },

  customSuccessObject: (req, res, log) => ({
    ...log,
    requestId: req.id,
    outcome: res.statusCode < HTTP_STATUS.BAD_REQUEST
      ? "SUCCESS"
      : "FAILURE"
  }),

  customErrorObject: (req, res, err, log) => ({
    ...log,
    requestId: req.id,
    outcome: "FAILURE"
  }),

  customLogLevel: (req, res, err) => {
    if (err || res.statusCode >= HTTP_STATUS.INTERNAL_SERVER_ERROR) return "error";
    if (res.statusCode >= HTTP_STATUS.BAD_REQUEST) return "warn";
    return "info";
  }
});
