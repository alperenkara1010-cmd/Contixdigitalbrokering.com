import { Router } from 'express';
import { ForwarderController } from '../controllers/forwarder.controller';

const router = Router();

// Forwarder routes
router.post('/', ForwarderController.create);
router.get('/', ForwarderController.getAll);
router.get('/:id', ForwarderController.getById);

export default router;
