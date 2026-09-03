import { Offer, IOffer } from '../models/mongodb/Offer';

export interface MatchResult {
  offer: IOffer;
  score: number;
  priceScore: number;
  speedScore: number;
  reliabilityScore: number;
  badges: {
    bestOverall?: boolean;
    cheapest?: boolean;
    fastest?: boolean;
    mostReliable?: boolean;
  };
}

export class TradingMatchingService {
  /**
   * Calculate AI-based matching score for offers
   * score = (priceScore * 0.5) + (speedScore * 0.3) + (reliability * 0.2)
   */
  static async matchOffers(filters: {
    originPort?: string;
    destinationPort?: string;
    containerType?: string;
    minPrice?: number;
    maxPrice?: number;
  }): Promise<MatchResult[]> {
    try {
      // Build query
      const query: any = {
        status: 'active',
        validUntil: { $gte: new Date() },
      };

      if (filters.originPort) query.originPort = filters.originPort;
      if (filters.destinationPort) query.destinationPort = filters.destinationPort;
      if (filters.containerType) query.containerType = filters.containerType;
      if (filters.minPrice || filters.maxPrice) {
        query.price = {};
        if (filters.minPrice) query.price.$gte = filters.minPrice;
        if (filters.maxPrice) query.price.$lte = filters.maxPrice;
      }

      // Get all matching offers
      const offers = await Offer.find(query).lean();

      if (offers.length === 0) {
        return [];
      }

      // Calculate scores
      const minPrice = Math.min(...offers.map((o) => o.price));
      const fastestTransit = Math.min(...offers.map((o) => o.transitTimeDays));

      const results: MatchResult[] = offers.map((offer) => {
        const priceScore = minPrice / offer.price;
        const speedScore = fastestTransit / offer.transitTimeDays;
        const reliabilityScore = offer.carrierRating / 5;

        const score = priceScore * 0.5 + speedScore * 0.3 + reliabilityScore * 0.2;

        return {
          offer,
          score,
          priceScore,
          speedScore,
          reliabilityScore,
          badges: {},
        };
      });

      // Sort by score (descending)
      results.sort((a, b) => b.score - a.score);

      // Assign badges
      if (results.length > 0) {
        // Best overall (highest score)
        results[0].badges.bestOverall = true;

        // Cheapest
        const cheapest = results.reduce((min, current) =>
          current.offer.price < min.offer.price ? current : min
        );
        cheapest.badges.cheapest = true;

        // Fastest
        const fastest = results.reduce((min, current) =>
          current.offer.transitTimeDays < min.offer.transitTimeDays ? current : min
        );
        fastest.badges.fastest = true;

        // Most reliable
        const mostReliable = results.reduce((max, current) =>
          current.offer.carrierRating > max.offer.carrierRating ? current : max
        );
        mostReliable.badges.mostReliable = true;
      }

      return results;
    } catch (error: any) {
      throw new Error(`Matching service error: ${error.message}`);
    }
  }

  /**
   * Get depth of market (DOM) data for a route
   */
  static async getDepthOfMarket(route: string): Promise<{
    asks: Array<{ price: number; qty: number; carrier: string }>;
    bids: Array<{ price: number; qty: number; shipper: string }>;
  }> {
    try {
      const [origin, destination] = route.split(' → ');

      // Get all active offers (asks)
      const offers = await Offer.find({
        originPort: origin,
        destinationPort: destination,
        status: 'active',
        validUntil: { $gte: new Date() },
      }).lean();

      // Get all pending bids
      const offerIds = offers.map((o) => o._id.toString());
      const { Bid } = await import('../models/mongodb/Bid');
      const bids = await Bid.find({
        offerId: { $in: offerIds },
        status: 'pending',
      }).lean();

      // Build DOM
      const asks = offers
        .map((offer) => ({
          price: offer.price,
          qty: offer.capacityFEU,
          carrier: offer.carrierName,
        }))
        .sort((a, b) => a.price - b.price); // Sort asks ascending

      const bidsDOM = bids.map((bid) => ({
        price: bid.price,
        qty: bid.cargoWeight || 0,
        shipper: bid.bidderId,
      }));

      // Aggregate bids by price
      const bidsMap = new Map<number, { price: number; qty: number; shippers: string[] }>();
      bidsDOM.forEach((bid) => {
        if (!bidsMap.has(bid.price)) {
          bidsMap.set(bid.price, { price: bid.price, qty: 0, shippers: [] });
        }
        const entry = bidsMap.get(bid.price)!;
        entry.qty += bid.qty;
        entry.shippers.push(bid.shipper);
      });

      const bidsAggregated = Array.from(bidsMap.values())
        .map((entry) => ({
          price: entry.price,
          qty: entry.qty,
          shipper: `${entry.shippers.length} shipper(s)`,
        }))
        .sort((a, b) => b.price - a.price); // Sort bids descending

      return {
        asks,
        bids: bidsAggregated,
      };
    } catch (error: any) {
      throw new Error(`DOM service error: ${error.message}`);
    }
  }
}

