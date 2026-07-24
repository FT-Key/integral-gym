import type { Request, Response, NextFunction } from 'express';
import { userRepository } from '../repositories/userRepository.ts';
import { AppError } from '../middleware/errorHandler.ts';
import * as argon2 from 'argon2';
import { v4 as uuid } from 'uuid';

export const userController = {
  list(_req: Request, res: Response, next: NextFunction) {
    try {
      const users = userRepository.findAll().map((u) => ({
        id: u.id,
        email: u.email,
        username: u.username,
        fullName: u.fullName,
        role: u.role,
        isActive: u.isActive,
        deletedAt: u.deletedAt,
        createdAt: u.createdAt,
      }));
      res.json({ success: true, data: users });
    } catch (err) {
      next(err);
    }
  },

  getById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = userRepository.findById(req.params.id as string);
      if (!user) throw new AppError(404, 'User not found');
      res.json({
        success: true,
        data: {
          id: user.id,
          email: user.email,
          username: user.username,
          fullName: user.fullName,
          role: user.role,
          isActive: user.isActive,
          createdAt: user.createdAt,
        },
      });
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, username, fullName, password, role } = req.body as Record<string, string>;
      if (!email || !username || !fullName || !password || !role) {
        throw new AppError(400, 'Missing required fields');
      }
      if (userRepository.findByEmail(email)) throw new AppError(409, 'Email already exists');
      if (userRepository.findByUsername(username)) throw new AppError(409, 'Username already exists');

      const passwordHash = await argon2.hash(password, { type: argon2.argon2id, timeCost: 3 });
      const user = userRepository.create({
        id: uuid(),
        email,
        username,
        fullName,
        passwordHash,
        role: role as 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'RECEPTIONIST' | 'TRAINER',
      });
      res.status(201).json({
        success: true,
        data: {
          id: user!.id,
          email: user!.email,
          username: user!.username,
          fullName: user!.fullName,
          role: user!.role,
        },
      });
    } catch (err) {
      next(err);
    }
  },

  update(req: Request, res: Response, next: NextFunction) {
    try {
      const user = userRepository.update(req.params.id as string, req.body);
      if (!user) throw new AppError(404, 'User not found');
      res.json({
        success: true,
        data: {
          id: user.id,
          email: user.email,
          username: user.username,
          fullName: user.fullName,
          role: user.role,
          isActive: user.isActive,
        },
      });
    } catch (err) {
      next(err);
    }
  },

  delete(req: Request, res: Response, next: NextFunction) {
    try {
      const user = userRepository.findById(req.params.id as string);
      if (!user) throw new AppError(404, 'User not found');
      userRepository.softDelete(req.params.id as string);
      res.json({ success: true, message: 'User deleted' });
    } catch (err) {
      next(err);
    }
  },
};
