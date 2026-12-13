import 'dotenv/config';
import { defineConfig as ormConfig, postgres15, postgresDriver } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

export default definePrismaConfig({
  skills: {
    agents: ['claude', 'cursor', 'agents', 'devin'],
  },
  orm: ormConfig({
    contract: {
      path: './src/prisma/contract.prisma',
      // Postgres 15 is the minimum Prisma 8 supports, and every Neon plan meets it.
      requiredCapabilities: [...postgres15, ...postgresDriver],
    },
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});
