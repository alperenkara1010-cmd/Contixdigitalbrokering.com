import { Router } from 'express';
import { MatchingController } from '../controllers/matching.controller';

const router = Router();

// Matching routes
router.post('/', MatchingController.match);

export default router;
