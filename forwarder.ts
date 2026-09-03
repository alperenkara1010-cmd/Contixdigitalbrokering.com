export interface Forwarder {
  id: string;
  userId: string;
  companyName: string;
  lat?: number;
  lng?: number;
  services: string[];
  capacityTon?: number;
  capacityFeu?: number;
  rating: number;
  certificates: string[];
  contact?: {
    phone?: string;
    email?: string;
    website?: string;
  };
  completedShipments: number;
  createdAt: string;
  updatedAt: string;
}

export interface MatchResult {
  forwarder: Forwarder;
  score: number;
  capacityScore: number;
  distanceScore: number;
  ratingScore: number;
}

export interface CargoFilters {
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
  serviceType: string;
  minCapacity: string;
  minRating: string;
  radiusKm: string;
}

export interface BookingRequest {
  shipperId: string;
  forwarderId: string;
  cargoWeight: number;
  serviceType: string;
  containerType?: string;
  notes?: string;
  originLat?: number;
  originLng?: number;
  destLat?: number;
  destLng?: number;
}
