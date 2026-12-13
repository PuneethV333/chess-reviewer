import type { NextFunction, Request, Response } from 'express';
import { appConfig } from '../config/app.config.ts';

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: 'Not found',
    path: req.originalUrl,
  });
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  console.error('[error]:', error instanceof Error ? error.stack : error);

  if (res.headersSent) return;

  const message = error instanceof Error ? error.message : 'Unexpected error';

  res.status(500).json({
    error: 'Internal server error',
    ...(appConfig.isProduction ? {} : { message }),
  });
}
