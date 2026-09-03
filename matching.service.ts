import { AppDataSource } from '../config/database';
import { Forwarder } from '../models/Forwarder';

interface MatchRequest {
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
  weight: number;
  serviceType?: string;
}

interface MatchResult {
  forwarder: Forwarder;
  score: number;
  capacityScore: number;
  distanceScore: number;
  ratingScore: number;
}

export class MatchingService {
  /**
   * Smart Matching Algorithm
   * 
   * Score calculation:
   * - capacityScore (40%): Forwarder capacity vs cargo weight
   * - distanceScore (40%): Distance from origin
   * - ratingScore (20%): Forwarder rating (0-5)
   */
  static async matchCargo(request: MatchRequest): Promise<MatchResult[]> {
    // Check if database is initialized
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    
    const forwarderRepository = AppDataSource.getRepository(Forwarder);

    // Build query
    let query = forwarderRepository.createQueryBuilder('forwarder');

    // Filter by service type if provided
    if (request.serviceType) {
      query = query.where('forwarder.services @> :serviceType', {
        serviceType: JSON.stringify([request.serviceType]),
      });
    }

    // Get all matching forwarders
    const forwarders = await query.getMany();

    // Calculate scores for each forwarder
    const results: MatchResult[] = forwarders
      .filter((f) => f.lat && f.lng) // Only forwarders with location
      .map((forwarder) => {
        // Capacity Score (40% weight)
        const capacityScore = forwarder.capacityTon && forwarder.capacityTon >= request.weight
          ? 1.0
          : forwarder.capacityTon
          ? forwarder.capacityTon / request.weight
          : 0;

        // Distance Score (40% weight) - inverse distance
        const distanceKm = this.calculateDistance(
          request.origin.lat,
          request.origin.lng,
          forwarder.lat!,
          forwarder.lng!
        );
        const distanceScore = 1 / (1 + distanceKm / 1000);

        // Rating Score (20% weight) - normalized to 0-1
        const ratingScore = forwarder.rating / 5;

        // Total weighted score
        const score = capacityScore * 0.4 + distanceScore * 0.4 + ratingScore * 0.2;

        return {
          forwarder,
          score,
          capacityScore,
          distanceScore,
          ratingScore,
        };
      })
      .filter((result) => result.score > 0) // Filter out zero scores
      .sort((a, b) => b.score - a.score); // Sort by score descending

    return results;
  }

  /**
   * Calculate distance between two coordinates using Haversine formula
   */
  private static calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLng = (lng2 - lng1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
}
