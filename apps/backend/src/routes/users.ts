import { Router } from 'express';
import { userController } from '../controllers/userController.ts';
import { authenticate } from '../middleware/authenticate.ts';
import { requirePermission } from '../middleware/requirePermission.ts';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('settings', 'read'), userController.list);
router.get('/:id', requirePermission('settings', 'read'), userController.getById);
router.post('/', requirePermission('settings', 'admin'), userController.create);
router.put('/:id', requirePermission('settings', 'admin'), userController.update);
router.delete('/:id', requirePermission('settings', 'admin'), userController.delete);

export default router;
