import { Request, Response } from 'express';
import { Bid, IBid } from '../models/mongodb/Bid';
import { Offer } from '../models/mongodb/Offer';
import { broadcastTradingEvent } from '../utils/socket-broadcast';

export class BidController {
  // Create new bid
  static async create(req: Request, res: Response) {
    try {
      const bidData = req.body;
      bidData.timestamp = new Date();
      
      const bid = new Bid(bidData);
      await bid.save();
      
      // Broadcast new bid event
      const offer = await Offer.findById(bid.offerId);
      if (offer) {
        const route = `${offer.originPort} → ${offer.destinationPort}`;
        broadcastTradingEvent('new-bid', bid, route);
      }
      
      res.status(201).json(bid);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get all bids with filters
  static async getAll(req: Request, res: Response) {
    try {
      const { offerId, route, status = 'pending' } = req.query;

      const query: any = { status };

      if (offerId) {
        query.offerId = offerId;
      } else if (route) {
        // If route provided, find offers matching the route first
        const [origin, destination] = String(route).split(' → ');
        const offers = await Offer.find({
          originPort: origin,
          destinationPort: destination,
          status: 'active',
        }).select('_id');
        const offerIds = offers.map((o) => o._id.toString());
        query.offerId = { $in: offerIds };
      }

      const bids = await Bid.find(query)
        .sort({ price: -1, timestamp: -1 })
        .lean();

      res.json(bids);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get bid by ID
  static async getById(req: Request, res: Response) {
    try {
      const bid = await Bid.findById(req.params.id);
      if (!bid) {
        return res.status(404).json({ error: 'Bid not found' });
      }
      res.json(bid);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Accept bid (creates a trade)
  static async accept(req: Request, res: Response) {
    try {
      const bid = await Bid.findById(req.params.id);
      if (!bid) {
        return res.status(404).json({ error: 'Bid not found' });
      }

      if (bid.status !== 'pending') {
        return res.status(400).json({ error: 'Bid is not pending' });
      }

      // Update bid status
      bid.status = 'accepted';
      await bid.save();

      // Get offer to get seller info
      const offer = await Offer.findById(bid.offerId);
      if (!offer) {
        return res.status(404).json({ error: 'Offer not found' });
      }

      // Create trade will be handled by trade controller
      // For now, return the bid with offer info
      res.json({
        bid,
        offer,
        message: 'Bid accepted. Trade should be created.',
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Reject bid
  static async reject(req: Request, res: Response) {
    try {
      const bid = await Bid.findByIdAndUpdate(
        req.params.id,
        { status: 'rejected' },
        { new: true }
      );
      if (!bid) {
        return res.status(404).json({ error: 'Bid not found' });
      }
      res.json(bid);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}

