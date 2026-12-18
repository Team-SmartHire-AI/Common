import { createApp } from "./app";
import { env } from "./infrastructure/config/env";
import { logger } from "./infrastructure/logging/logger";

const app = createApp();

const server = app.listen(env.PORT, () => {
  logger.info(
    { port: env.PORT },
    "Server started"
  );
});

/**
 * Stops accepting connections on SIGTERM or SIGINT and exits once
 * the HTTP server finishes closing.
 */
function shutdown() {
  logger.info("Server shutting down");

  server.close(() => {
    process.exit(0);
  });
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);