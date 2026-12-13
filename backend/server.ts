import { startServer } from './src/server.ts';

startServer().catch((error: unknown) => {
  console.error('[startup]: failed to start server');
  console.error(error);
  process.exit(1);
});
