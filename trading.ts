export interface Offer {
  _id: string;
  forwarderId: string;
  originPort: string;
  destinationPort: string;
  containerType: 'FCL' | 'LCL' | 'Reefer' | 'ISO Tank';
  price: number;
  currency: string;
  transitTimeDays: number;
  validUntil: string;
  carrierName: string;
  capacityFEU: number;
  serviceFrequency: string;
  notes?: string;
  carrierRating: number;
  status: 'active' | 'full' | 'expired';
  createdAt: string;
  updatedAt: string;
}

export interface Bid {
  _id: string;
  offerId: string;
  bidderId: string;
  price: number;
  currency: string;
  cargoWeight?: number;
  notes?: string;
  status: 'pending' | 'accepted' | 'rejected' | 'expired';
  timestamp: string;
  createdAt: string;
}

export interface Trade {
  _id: string;
  offerId: string;
  buyerId: string;
  sellerId: string;
  price: number;
  currency: string;
  route: string;
  originPort: string;
  destinationPort: string;
  containerType: string;
  cargoWeight?: number;
  timestamp: string;
  createdAt: string;
}

export interface MatchResult {
  offer: Offer;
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

export interface RouteStats {
  route: string;
  lowestAsk: number | null;
  highestBid: number | null;
  spread: number | null;
  offerCount: number;
  bidCount: number;
  recentTrades: Trade[];
}

export interface DepthOfMarket {
  asks: Array<{ price: number; qty: number; carrier: string }>;
  bids: Array<{ price: number; qty: number; shipper: string }>;
}

export interface OfferFilters {
  originPort?: string;
  destinationPort?: string;
  containerType?: string;
  minPrice?: number;
  maxPrice?: number;
  carrierName?: string;
  status?: 'active' | 'full' | 'expired';
}

export interface BidFormData {
  offerId: string;
  price: number;
  currency: string;
  cargoWeight?: number;
  notes?: string;
}

