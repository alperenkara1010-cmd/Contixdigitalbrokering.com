import api from './api';
import type { Offer, Bid, Trade, MatchResult, RouteStats, DepthOfMarket, OfferFilters, BidFormData } from '../types/trading';

// Offer API
export const offerApi = {
  getAll: (filters?: OfferFilters) => 
    api.get<Offer[]>('/offers', { params: filters }),
  
  getById: (id: string) => 
    api.get<Offer>(`/offers/${id}`),
  
  create: (offer: Partial<Offer>) => 
    api.post<Offer>('/offers', offer),
  
  update: (id: string, offer: Partial<Offer>) => 
    api.put<Offer>(`/offers/${id}`, offer),
  
  delete: (id: string) => 
    api.delete(`/offers/${id}`),
  
  markAsFull: (id: string) => 
    api.patch(`/offers/${id}/full`),
};

// Bid API
export const bidApi = {
  getAll: (params?: { offerId?: string; route?: string; status?: string }) => 
    api.get<Bid[]>('/bids', { params }),
  
  getById: (id: string) => 
    api.get<Bid>(`/bids/${id}`),
  
  create: (bid: BidFormData) => 
    api.post<Bid>('/bids', bid),
  
  accept: (id: string) => 
    api.post(`/bids/${id}/accept`),
  
  reject: (id: string) => 
    api.post(`/bids/${id}/reject`),
};

// Trade API
export const tradeApi = {
  getAll: (params?: { route?: string; buyerId?: string; sellerId?: string; limit?: number }) => 
    api.get<Trade[]>('/trades', { params }),
  
  getById: (id: string) => 
    api.get<Trade>(`/trades/${id}`),
  
  create: (trade: Partial<Trade>) => 
    api.post<Trade>('/trades', trade),
  
  getRouteStats: (route: string) => 
    api.get<RouteStats>('/trades/stats', { params: { route } }),
};

// Matching API
export const matchingApi = {
  matchOffers: (filters: OfferFilters) => 
    api.post<MatchResult[]>('/trading/match', filters),
  
  getDepthOfMarket: (route: string) => 
    api.get<DepthOfMarket>('/trading/dom', { params: { route } }),
};

