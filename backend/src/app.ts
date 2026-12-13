import express from 'express';
import type { Request, Response } from 'express';
import { healthRouter } from './routes/health.routes.ts';
import { errorHandler, notFoundHandler } from './middleware/error.middleware.ts';

export const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/test', (_: Request, res: Response) => {
  console.log('[test]:Pass');
  res.json({ result: 'working fine' });
});

app.use('/health', healthRouter);

app.use(notFoundHandler);
app.use(errorHandler);
