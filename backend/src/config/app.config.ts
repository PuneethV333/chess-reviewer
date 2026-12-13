import { env } from './env.ts';

export const appConfig = {
  nodeEnv: env.NODE_ENV,
  host: env.HOST,
  port: env.PORT,
  frontendUrl: env.FRONTEND_URL,
  isProduction: env.NODE_ENV === 'production',
} as const;
