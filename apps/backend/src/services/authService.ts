import * as argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { v4 as uuid } from 'uuid';
import { userRepository } from '../repositories/userRepository.ts';
import { refreshTokenRepository } from '../repositories/refreshTokenRepository.ts';
import { AppError } from '../middleware/errorHandler.ts';

const JWT_SECRET = process.env.JWT_SECRET || 'integral-gym-dev-secret-change-in-production';
const ACCESS_TOKEN_EXPIRY = '15m';
const REFRESH_TOKEN_EXPIRY_DAYS = 7;

function generateTokenHash(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function getPermissionsForRole(role: string): string[] {
  const modules = [
    'dashboard', 'clients', 'memberships', 'payments', 'attendance',
    'products', 'suppliers', 'employees', 'reports', 'settings',
  ];
  if (role === 'SUPER_ADMIN') return modules.flatMap((m) => [`${m}_read`, `${m}_write`, `${m}_delete`, `${m}_admin`]);
  if (role === 'ADMIN') return modules.flatMap((m) => [`${m}_read`, `${m}_write`]);
  if (role === 'MANAGER') return modules.flatMap((m) => [`${m}_read`]);
  if (role === 'RECEPTIONIST') return ['clients_read', 'clients_write', 'attendance_read', 'attendance_write', 'payments_read', 'memberships_read'];
  if (role === 'TRAINER') return ['clients_read', 'attendance_read'];
  return [];
}

export const authService = {
  async login(emailOrUsername: string, password: string) {
    const user = userRepository.findByEmail(emailOrUsername) ?? userRepository.findByUsername(emailOrUsername);
    if (!user || user.deletedAt) {
      throw new AppError(401, 'Invalid credentials');
    }

    const valid = await argon2.verify(user.passwordHash, password);
    if (!valid) {
      throw new AppError(401, 'Invalid credentials');
    }

    if (!user.isActive) {
      throw new AppError(403, 'Account is inactive');
    }

    const permissions = getPermissionsForRole(user.role);
    const accessToken = jwt.sign(
      { userId: user.id, role: user.role, permissions },
      JWT_SECRET,
      { expiresIn: ACCESS_TOKEN_EXPIRY },
    );

    const refreshToken = uuid();
    const refreshTokenHash = generateTokenHash(refreshToken);
    const expiresAt = new Date(Date.now() + REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000).toISOString();

    refreshTokenRepository.create(user.id, refreshTokenHash, expiresAt);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        fullName: user.fullName,
        role: user.role,
      },
    };
  },

  async refresh(refreshToken: string) {
    const tokenHash = generateTokenHash(refreshToken);
    const stored = refreshTokenRepository.findByTokenHash(tokenHash);
    if (!stored) {
      throw new AppError(401, 'Invalid refresh token');
    }

    if (new Date(stored.expiresAt) < new Date()) {
      refreshTokenRepository.revoke(stored.id);
      throw new AppError(401, 'Refresh token expired');
    }

    refreshTokenRepository.revoke(stored.id);

    const user = userRepository.findById(stored.userId);
    if (!user || user.deletedAt || !user.isActive) {
      throw new AppError(401, 'User not found or inactive');
    }

    const permissions = getPermissionsForRole(user.role);
    const accessToken = jwt.sign(
      { userId: user.id, role: user.role, permissions },
      JWT_SECRET,
      { expiresIn: ACCESS_TOKEN_EXPIRY },
    );

    const newRefreshToken = uuid();
    const newRefreshTokenHash = generateTokenHash(newRefreshToken);
    const expiresAt = new Date(Date.now() + REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000).toISOString();

    refreshTokenRepository.create(user.id, newRefreshTokenHash, expiresAt);

    return {
      accessToken,
      refreshToken: newRefreshToken,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        fullName: user.fullName,
        role: user.role,
      },
    };
  },

  async logout(refreshToken: string) {
    const tokenHash = generateTokenHash(refreshToken);
    const stored = refreshTokenRepository.findByTokenHash(tokenHash);
    if (stored) {
      refreshTokenRepository.revoke(stored.id);
    }
  },

  getMe(userId: string) {
    const user = userRepository.findById(userId);
    if (!user || user.deletedAt) {
      throw new AppError(404, 'User not found');
    }
    const permissions = getPermissionsForRole(user.role);
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      fullName: user.fullName,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      permissions,
    };
  },
};
