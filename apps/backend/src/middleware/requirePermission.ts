import type { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler.ts';

export function requirePermission(module: string, action: string) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new AppError(401, 'Not authenticated');
    }

    if (req.user.role === 'SUPER_ADMIN') {
      next();
      return;
    }

    const permission = `${module}_${action}`;
    if (!req.user.permissions.includes(permission)) {
      throw new AppError(403, `Missing permission: ${permission}`);
    }

    next();
  };
}
