import { eq, and } from 'drizzle-orm';
import { db } from '../db/index.ts';
import { refreshTokens } from '../db/schema/index.ts';
import { v4 as uuid } from 'uuid';

export const refreshTokenRepository = {
  create(userId: string, tokenHash: string, expiresAt: string) {
    const id = uuid();
    db.insert(refreshTokens).values({ id, userId, tokenHash, expiresAt }).run();
    return id;
  },

  findByTokenHash(tokenHash: string) {
    return db
      .select()
      .from(refreshTokens)
      .where(
        and(eq(refreshTokens.tokenHash, tokenHash), eq(refreshTokens.isRevoked, false)),
      )
      .get() ?? null;
  },

  revoke(id: string) {
    db.update(refreshTokens)
      .set({ isRevoked: true })
      .where(eq(refreshTokens.id, id))
      .run();
  },

  revokeAllForUser(userId: string) {
    db.update(refreshTokens)
      .set({ isRevoked: true })
      .where(eq(refreshTokens.userId, userId))
      .run();
  },
};
