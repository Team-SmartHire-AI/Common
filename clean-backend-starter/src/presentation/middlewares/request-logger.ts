import pinoHttp from "pino-http";
import { randomUUID } from "node:crypto";
import { logger } from "../../infrastructure/logging/logger";
import { COMMON_MESSAGES, HTTP_STATUS } from "../../shared/constants";

/**
 * Logs HTTP request outcomes with a request ID that clients can use to report failures.
 */
export const requestLogger = pinoHttp({
  logger,

  /**
   * Generates a UUID for the log entry and exposes it in the `X-Request-ID` header.
   */
  genReqId: (req, res) => {
    const requestId = randomUUID();

    res.setHeader("X-Request-ID", requestId);

    return requestId;
  },

  serializers: {
    /**
     * Limits request details in logs to the ID and HTTP method.
     */
    req: (req) => ({
      id: req.id,
      method: req.method
    }),

    /**
     * Records the status code without logging response headers or content.
     */
    res: (res) => ({
      statusCode: res.statusCode
    }),

    /**
     * Replaces potentially sensitive error details with a generic message.
     */
    err: () => ({
      message: COMMON_MESSAGES.REQUEST_FAILED
    })
  },

  /**
   * Marks completed requests with HTTP status 400 or higher as failures.
   */
  customSuccessObject: (req, res, log) => ({
    ...log,
    requestId: req.id,
    outcome: res.statusCode < HTTP_STATUS.BAD_REQUEST
      ? "SUCCESS"
      : "FAILURE"
  }),

  /**
   * Associates a failed request with its ID regardless of the response status.
   */
  customErrorObject: (req, res, err, log) => ({
    ...log,
    requestId: req.id,
    outcome: "FAILURE"
  }),

  /**
   * Logs exceptions and server errors as errors, client errors as warnings,
   * and all other responses at the info level.
   */
  customLogLevel: (req, res, err) => {
    if (err || res.statusCode >= HTTP_STATUS.INTERNAL_SERVER_ERROR) return "error";
    if (res.statusCode >= HTTP_STATUS.BAD_REQUEST) return "warn";
    return "info";
  }
});
