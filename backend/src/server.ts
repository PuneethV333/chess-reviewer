import { app } from "./app.ts";
import { appConfig } from "./config/app.config.ts";
import { connectRedis } from "./config/redis.config.ts";
import { closeDatabase, connectDatabase } from "./prisma/db.ts";

/** Connects to the database, then starts the HTTP server. */
export async function startServer(): Promise<void> {
  await connectDatabase();
  console.log("[db]: connected to PostgreSQL");
  await connectRedis();

  const server = app.listen(appConfig.port, appConfig.host, () => {
    console.log(
      `[started]: server listening on http://${appConfig.host}:${appConfig.port}`,
    );
  });

  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) return;
    shuttingDown = true;

    console.log(`[stop]: ${signal} received, shutting down`);

    server.close(() => {
      void closeDatabase().finally(() => {
        process.exit(0);
      });
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
