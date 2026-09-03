import { Router } from 'express';
import { BookingController } from '../controllers/booking.controller';

const router = Router();

// Booking routes
router.post('/', BookingController.create);
router.get('/', BookingController.getAll);

export default router;
