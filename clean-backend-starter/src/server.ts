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

function shutdown() {
  logger.info("Server shutting down");

  server.close(() => {
    process.exit(0);
  });
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);