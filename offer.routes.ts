import { Router } from 'express';
import { OfferController } from '../controllers/offer.controller';

const router = Router();

router.post('/', OfferController.create);
router.get('/', OfferController.getAll);
router.get('/:id', OfferController.getById);
router.put('/:id', OfferController.update);
router.delete('/:id', OfferController.delete);
router.patch('/:id/full', OfferController.markAsFull);

export default router;

