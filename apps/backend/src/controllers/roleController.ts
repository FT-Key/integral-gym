import type { Request, Response, NextFunction } from 'express';
import { roleService } from '../services/roleService.ts';

export const roleController = {
  list(_req: Request, res: Response, next: NextFunction) {
    try {
      const roles = roleService.findAll();
      res.json({ success: true, data: roles });
    } catch (err) {
      next(err);
    }
  },

  getById(req: Request, res: Response, next: NextFunction) {
    try {
      const role = roleService.findById(req.params.id as string);
      res.json({ success: true, data: role });
    } catch (err) {
      next(err);
    }
  },

  create(req: Request, res: Response, next: NextFunction) {
    try {
      const role = roleService.create(req.body);
      res.status(201).json({ success: true, data: role });
    } catch (err) {
      next(err);
    }
  },

  update(req: Request, res: Response, next: NextFunction) {
    try {
      const role = roleService.update(req.params.id as string, req.body);
      res.json({ success: true, data: role });
    } catch (err) {
      next(err);
    }
  },

  delete(req: Request, res: Response, next: NextFunction) {
    try {
      roleService.delete(req.params.id as string);
      res.json({ success: true, message: 'Role deleted' });
    } catch (err) {
      next(err);
    }
  },
};
