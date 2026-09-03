import { Router } from 'express';
import { TradeController } from '../controllers/trade.controller';

const router = Router();

router.post('/', TradeController.create);
router.get('/', TradeController.getAll);
router.get('/stats', TradeController.getRouteStats);
router.get('/:id', TradeController.getById);

export default router;

