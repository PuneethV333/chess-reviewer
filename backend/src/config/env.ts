import 'dotenv/config';
import { z } from 'zod';
import { envSchema } from '../types/data.type.ts';

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(
    `Invalid environment configuration:\n${z.prettifyError(parsed.error)}`,
  );
}

export const env = parsed.data;
