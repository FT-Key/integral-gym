export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'RECEPTIONIST' | 'TRAINER';

export type Permission = `${string}_${'read' | 'write' | 'delete' | 'admin'}`;

export interface User {
  id: string;
  email: string;
  username: string;
  fullName: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
}

export const ROLES: Record<Role, { label: string; description: string }> = {
  SUPER_ADMIN: { label: 'Super Admin', description: 'Acceso total al sistema' },
  ADMIN: { label: 'Administrador', description: 'Gestión operativa del gym' },
  MANAGER: { label: 'Gerente', description: 'Supervisión de operaciones' },
  RECEPTIONIST: { label: 'Recepcionista', description: 'Atención al cliente' },
  TRAINER: { label: 'Entrenador', description: 'Gestión de rutinas' },
};

export const MODULES = [
  'dashboard',
  'clients',
  'memberships',
  'payments',
  'attendance',
  'products',
  'suppliers',
  'employees',
  'reports',
  'settings',
] as const;

export type Module = (typeof MODULES)[number];

export const PERMISSIONS = (
  MODULES as readonly string[]
).flatMap((m) =>
  (['read', 'write', 'delete', 'admin'] as const).map((a) => `${m}_${a}` as const),
) as `${Module}_${'read' | 'write' | 'delete' | 'admin'}`[];
