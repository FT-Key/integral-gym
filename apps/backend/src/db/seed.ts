import { db } from './index.ts';
import { users } from './schema/index.ts';
import { v4 as uuid } from 'uuid';
import * as argon2 from 'argon2';
import { roleService } from '../services/roleService.ts';

async function seed() {
  const passwordHash = await argon2.hash('admin123', { type: argon2.argon2id, timeCost: 3 });

  const existing = db.select().from(users).all();
  const superAdmin = existing.find((u) => u.email === 'admin@integral-gym.com');

  if (!superAdmin) {
    db.insert(users).values({
      id: uuid(),
      email: 'admin@integral-gym.com',
      username: 'superadmin',
      fullName: 'Super Admin',
      passwordHash,
      role: 'SUPER_ADMIN',
      isActive: true,
    }).run();
    console.log('Seed: superadmin user created');
  }

  await roleService.seedDefaults();
  console.log('Seed: default roles created');
}

seed().catch(console.error);
