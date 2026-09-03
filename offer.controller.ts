import { Request, Response } from 'express';
import { Offer, IOffer } from '../models/mongodb/Offer';
import { broadcastTradingEvent } from '../utils/socket-broadcast';

export class OfferController {
  // Create new offer
  static async create(req: Request, res: Response) {
    try {
      const offerData = req.body;
      const offer = new Offer(offerData);
      await offer.save();
      
      // Broadcast new offer event
      const route = `${offer.originPort} → ${offer.destinationPort}`;
      broadcastTradingEvent('new-offer', offer, route);
      
      res.status(201).json(offer);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get all offers with filters
  static async getAll(req: Request, res: Response) {
    try {
      const {
        originPort,
        destinationPort,
        containerType,
        minPrice,
        maxPrice,
        carrierName,
        status = 'active',
      } = req.query;

      const query: any = { status };

      if (originPort) query.originPort = originPort;
      if (destinationPort) query.destinationPort = destinationPort;
      if (containerType) query.containerType = containerType;
      if (carrierName) query.carrierName = { $regex: carrierName, $options: 'i' };
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
      }

      // Filter out expired offers
      query.validUntil = { $gte: new Date() };

      const offers = await Offer.find(query)
        .sort({ createdAt: -1 })
        .lean();

      res.json(offers);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get offer by ID
  static async getById(req: Request, res: Response) {
    try {
      const offer = await Offer.findById(req.params.id);
      if (!offer) {
        return res.status(404).json({ error: 'Offer not found' });
      }
      res.json(offer);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Update offer
  static async update(req: Request, res: Response) {
    try {
      const offer = await Offer.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!offer) {
        return res.status(404).json({ error: 'Offer not found' });
      }
      
      // Broadcast price change if price was updated
      if (req.body.price) {
        const route = `${offer.originPort} → ${offer.destinationPort}`;
        broadcastTradingEvent('price-change', { offerId: offer._id, newPrice: offer.price }, route);
      }
      
      res.json(offer);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete offer
  static async delete(req: Request, res: Response) {
    try {
      const offer = await Offer.findByIdAndDelete(req.params.id);
      if (!offer) {
        return res.status(404).json({ error: 'Offer not found' });
      }
      res.json({ message: 'Offer deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Mark offer as full
  static async markAsFull(req: Request, res: Response) {
    try {
      const offer = await Offer.findByIdAndUpdate(
        req.params.id,
        { status: 'full' },
        { new: true }
      );
      if (!offer) {
        return res.status(404).json({ error: 'Offer not found' });
      }
      res.json(offer);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}

