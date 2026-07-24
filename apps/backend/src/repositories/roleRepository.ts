import { eq } from 'drizzle-orm';
import { db } from '../db/index.ts';
import { roles, rolePermissions } from '../db/schema/index.ts';
import type { InferSelectModel } from 'drizzle-orm';

export type Role = InferSelectModel<typeof roles>;

export const roleRepository = {
  findAll() {
    return db.select().from(roles).all();
  },

  findById(id: string) {
    return db.select().from(roles).where(eq(roles.id, id)).get() ?? null;
  },

  findByName(name: string) {
    return db.select().from(roles).where(eq(roles.name, name)).get() ?? null;
  },

  getPermissions(roleId: string) {
    return db.select().from(rolePermissions).where(eq(rolePermissions.roleId, roleId)).all();
  },

  setPermissions(roleId: string, permissions: string[]) {
    db.delete(rolePermissions).where(eq(rolePermissions.roleId, roleId)).run();
    const values = permissions.map((p) => ({
      id: crypto.randomUUID(),
      roleId,
      permission: p,
    }));
    if (values.length > 0) {
      db.insert(rolePermissions).values(values).run();
    }
  },

  create(data: { id: string; name: string; description?: string; isSystem?: boolean }) {
    db.insert(roles).values(data).run();
    return this.findById(data.id);
  },

  update(id: string, data: Partial<Pick<Role, 'name' | 'description'>>) {
    db.update(roles)
      .set({ ...data, updatedAt: new Date().toISOString() })
      .where(eq(roles.id, id))
      .run();
    return this.findById(id);
  },

  delete(id: string) {
    db.delete(rolePermissions).where(eq(rolePermissions.roleId, id)).run();
    db.delete(roles).where(eq(roles.id, id)).run();
  },
};
