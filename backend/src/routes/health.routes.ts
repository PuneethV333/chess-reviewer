import { Router } from 'express';
import { pingDatabase } from '../prisma/db.ts';

export const healthRouter = Router();

healthRouter.get('/', async (_req, res) => {
  await pingDatabase();
  res.json({ status: 'ok', database: 'up' });
});
