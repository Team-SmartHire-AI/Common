import pino from "pino";
import { env } from "../config/env";

export const logger = pino({
  level: env.LOG_LEVEL,

  base: {
    service: env.SERVICE_NAME
  },

  redact: {
    paths: [
      "password",
      "passwordHash",
      "token",
      "accessToken",
      "refreshToken",
      "otp",
      "authorization",
      "req.headers.authorization",
      "req.headers.cookie",
      "req.body"
    ],
    censor: "[REDACTED]"
  }
});
