import { Router } from 'express';
import healthRoutes from './health.ts';
import authRoutes from './auth.ts';
import rolesRoutes from './roles.ts';
import usersRoutes from './users.ts';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/roles', rolesRoutes);
router.use('/users', usersRoutes);

export default router;
