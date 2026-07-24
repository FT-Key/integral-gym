import { v4 as uuid } from 'uuid';
import { roleRepository } from '../repositories/roleRepository.ts';
import { AppError } from '../middleware/errorHandler.ts';

const DEFAULT_ROLES = [
  { name: 'SUPER_ADMIN', description: 'Acceso total al sistema', isSystem: true },
  { name: 'ADMIN', description: 'Gestión operativa del gym', isSystem: true },
  { name: 'MANAGER', description: 'Supervisión de operaciones', isSystem: true },
  { name: 'RECEPTIONIST', description: 'Atención al cliente', isSystem: true },
  { name: 'TRAINER', description: 'Gestión de rutinas', isSystem: true },
];

const DEFAULT_PERMISSIONS: Record<string, string[]> = {
  SUPER_ADMIN: [
    'dashboard_admin', 'clients_admin', 'memberships_admin', 'payments_admin',
    'attendance_admin', 'products_admin', 'suppliers_admin', 'employees_admin',
    'reports_admin', 'settings_admin',
  ],
  ADMIN: [
    'dashboard_read', 'dashboard_write',
    'clients_read', 'clients_write',
    'memberships_read', 'memberships_write',
    'payments_read', 'payments_write',
    'attendance_read', 'attendance_write',
    'products_read', 'products_write',
    'suppliers_read',
    'employees_read',
    'reports_read',
    'settings_read', 'settings_write',
  ],
  MANAGER: [
    'dashboard_read',
    'clients_read', 'memberships_read',
    'payments_read', 'attendance_read',
    'products_read', 'suppliers_read',
    'employees_read', 'reports_read',
  ],
  RECEPTIONIST: [
    'clients_read', 'clients_write',
    'attendance_read', 'attendance_write',
    'payments_read', 'memberships_read',
  ],
  TRAINER: [
    'clients_read', 'attendance_read',
  ],
};

export const roleService = {
  async seedDefaults() {
    for (const r of DEFAULT_ROLES) {
      const existing = roleRepository.findByName(r.name);
      if (!existing) {
        const id = uuid();
        roleRepository.create({ ...r, id });
        const perms = DEFAULT_PERMISSIONS[r.name] ?? [];
        roleRepository.setPermissions(id, perms);
      }
    }
  },

  findAll() {
    return roleRepository.findAll().map((r) => ({
      ...r,
      permissions: roleRepository.getPermissions(r.id).map((p) => p.permission),
    }));
  },

  findById(id: string) {
    const role = roleRepository.findById(id);
    if (!role) throw new AppError(404, 'Role not found');
    return {
      ...role,
      permissions: roleRepository.getPermissions(role.id).map((p) => p.permission),
    };
  },

  create(data: { name: string; description?: string; permissions?: string[] }) {
    const existing = roleRepository.findByName(data.name);
    if (existing) throw new AppError(409, 'Role already exists');
    const id = uuid();
    roleRepository.create({ id, name: data.name, description: data.description });
    if (data.permissions) {
      roleRepository.setPermissions(id, data.permissions);
    }
    return this.findById(id);
  },

  update(id: string, data: { name?: string; description?: string; permissions?: string[] }) {
    const role = roleRepository.findById(id);
    if (!role) throw new AppError(404, 'Role not found');
    if (role.isSystem && data.name && data.name !== role.name) {
      throw new AppError(400, 'Cannot rename system role');
    }
    if (data.name) roleRepository.update(id, { name: data.name });
    if (data.description !== undefined) roleRepository.update(id, { description: data.description });
    if (data.permissions) roleRepository.setPermissions(id, data.permissions);
    return this.findById(id);
  },

  delete(id: string) {
    const role = roleRepository.findById(id);
    if (!role) throw new AppError(404, 'Role not found');
    if (role.isSystem) throw new AppError(400, 'Cannot delete system role');
    roleRepository.delete(id);
  },
};
