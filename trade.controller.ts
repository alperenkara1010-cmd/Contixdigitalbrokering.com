import { Request, Response } from 'express';
import { Trade, ITrade } from '../models/mongodb/Trade';
import { Offer } from '../models/mongodb/Offer';
import { Bid } from '../models/mongodb/Bid';
import { broadcastTradingEvent } from '../utils/socket-broadcast';

export class TradeController {
  // Create new trade (from accepted offer or bid)
  static async create(req: Request, res: Response) {
    try {
      const { offerId, buyerId, sellerId, price, currency, cargoWeight, bidId } = req.body;

      // Get offer details
      const offer = await Offer.findById(offerId);
      if (!offer) {
        return res.status(404).json({ error: 'Offer not found' });
      }

      // Create trade
      const tradeData = {
        offerId,
        buyerId,
        sellerId: sellerId || offer.forwarderId,
        price,
        currency: currency || offer.currency,
        route: `${offer.originPort} → ${offer.destinationPort}`,
        originPort: offer.originPort,
        destinationPort: offer.destinationPort,
        containerType: offer.containerType,
        cargoWeight,
        timestamp: new Date(),
      };

      const trade = new Trade(tradeData);
      await trade.save();

      // If trade came from a bid, update bid status
      if (bidId) {
        await Bid.findByIdAndUpdate(bidId, { status: 'accepted' });
      }

      // Update offer status if needed (e.g., mark as full if capacity reached)
      // This logic can be expanded based on business requirements

      // Broadcast completed trade event
      broadcastTradingEvent('completed-trade', trade, trade.route);

      res.status(201).json(trade);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get all trades with filters
  static async getAll(req: Request, res: Response) {
    try {
      const { route, buyerId, sellerId, limit = 50 } = req.query;

      const query: any = {};

      if (route) query.route = route;
      if (buyerId) query.buyerId = buyerId;
      if (sellerId) query.sellerId = sellerId;

      const trades = await Trade.find(query)
        .sort({ timestamp: -1 })
        .limit(Number(limit))
        .lean();

      res.json(trades);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get trade by ID
  static async getById(req: Request, res: Response) {
    try {
      const trade = await Trade.findById(req.params.id);
      if (!trade) {
        return res.status(404).json({ error: 'Trade not found' });
      }
      res.json(trade);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get trading statistics for a route
  static async getRouteStats(req: Request, res: Response) {
    try {
      const { route } = req.query;

      if (!route) {
        return res.status(400).json({ error: 'Route parameter is required' });
      }

      const [origin, destination] = String(route).split(' → ');

      // Get active offers for this route
      const offers = await Offer.find({
        originPort: origin,
        destinationPort: destination,
        status: 'active',
        validUntil: { $gte: new Date() },
      });

      // Get pending bids for this route
      const offerIds = offers.map((o) => o._id.toString());
      const bids = await Bid.find({
        offerId: { $in: offerIds },
        status: 'pending',
      });

      // Get recent trades
      const trades = await Trade.find({
        route: String(route),
      })
        .sort({ timestamp: -1 })
        .limit(10)
        .lean();

      // Calculate stats
      const lowestAsk = offers.length > 0 ? Math.min(...offers.map((o) => o.price)) : null;
      const highestBid = bids.length > 0 ? Math.max(...bids.map((b) => b.price)) : null;
      const spread = lowestAsk && highestBid ? lowestAsk - highestBid : null;

      const stats = {
        route: String(route),
        lowestAsk,
        highestBid,
        spread,
        offerCount: offers.length,
        bidCount: bids.length,
        recentTrades: trades,
      };

      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}

