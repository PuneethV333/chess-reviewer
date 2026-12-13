import { env } from './env.ts';

export const databaseConfig = {
  url: env.DATABASE_URL,
  pool: {
    max: env.DB_POOL_MAX,
    connectionTimeoutMillis: env.DB_CONNECT_TIMEOUT_MS,
    idleTimeoutMillis: env.DB_IDLE_TIMEOUT_MS,
  },
} as const;
