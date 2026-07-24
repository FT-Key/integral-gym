import { Router } from 'express';
import { roleController } from '../controllers/roleController.ts';
import { authenticate } from '../middleware/authenticate.ts';
import { requirePermission } from '../middleware/requirePermission.ts';

const router = Router();

router.use(authenticate);
router.use(requirePermission('settings', 'admin'));

router.get('/', roleController.list);
router.get('/:id', roleController.getById);
router.post('/', roleController.create);
router.put('/:id', roleController.update);
router.delete('/:id', roleController.delete);

export default router;
