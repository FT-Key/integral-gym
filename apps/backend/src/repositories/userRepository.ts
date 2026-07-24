import { eq } from 'drizzle-orm';
import { db } from '../db/index.ts';
import { users } from '../db/schema/index.ts';
import type { InferSelectModel } from 'drizzle-orm';

export type User = InferSelectModel<typeof users>;

export const userRepository = {
  findById(id: string) {
    return db.select().from(users).where(eq(users.id, id)).get() ?? null;
  },

  findByEmail(email: string) {
    return db.select().from(users).where(eq(users.email, email)).get() ?? null;
  },

  findByUsername(username: string) {
    return db.select().from(users).where(eq(users.username, username)).get() ?? null;
  },

  findAll() {
    return db.select().from(users).all();
  },

  create(data: {
    id: string;
    email: string;
    username: string;
    fullName: string;
    passwordHash: string;
    role: 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'RECEPTIONIST' | 'TRAINER';
  }) {
    db.insert(users).values(data).run();
    return this.findById(data.id);
  },

  update(id: string, data: Partial<Pick<User, 'email' | 'fullName' | 'role' | 'isActive'>>) {
    db.update(users)
      .set({ ...data, updatedAt: new Date().toISOString() })
      .where(eq(users.id, id))
      .run();
    return this.findById(id);
  },

  softDelete(id: string) {
    db.update(users)
      .set({ deletedAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
      .where(eq(users.id, id))
      .run();
  },
};
