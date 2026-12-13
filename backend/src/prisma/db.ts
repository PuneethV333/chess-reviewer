import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };
import { databaseConfig } from '../config/db.config.ts';

export const contract = contractFromJson<Contract>(contractJson);

export const db = postgres({
  contract,
  url: databaseConfig.url,
  poolOptions: databaseConfig.pool,
});

/** Connects to PostgreSQL and verifies the database is reachable. */
export async function connectDatabase(): Promise<void> {
  await db.connect({ url: databaseConfig.url });
  await pingDatabase();
}

/** Runs a lightweight query to check that the database answers. */
export async function pingDatabase(): Promise<void> {
  const plan = db.raw.sql`SELECT 1 AS ok`.returnsRow({ ok: 'pg/int4@1' }).build();
  await db.query(plan);
}

/** Closes the connection pool. Only used when the process shuts down. */
export async function closeDatabase(): Promise<void> {
  await db.close();
}
