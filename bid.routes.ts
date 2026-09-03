import { Router } from 'express';
import { BidController } from '../controllers/bid.controller';

const router = Router();

router.post('/', BidController.create);
router.get('/', BidController.getAll);
router.get('/:id', BidController.getById);
router.post('/:id/accept', BidController.accept);
router.post('/:id/reject', BidController.reject);

export default router;

