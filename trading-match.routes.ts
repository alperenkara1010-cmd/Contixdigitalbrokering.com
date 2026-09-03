import { Router } from 'express';
import { TradingMatchingService } from '../services/trading-matching.service';

const router = Router();

router.post('/match', async (req, res) => {
  try {
    const matches = await TradingMatchingService.matchOffers(req.body);
    res.json(matches);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/dom', async (req, res) => {
  try {
    const { route } = req.query;
    if (!route) {
      return res.status(400).json({ error: 'Route parameter is required' });
    }
    const dom = await TradingMatchingService.getDepthOfMarket(String(route));
    res.json(dom);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

