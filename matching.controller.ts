import { Request, Response } from 'express';
import { MatchingService } from '../services/matching.service';

export class MatchingController {
  static async match(req: Request, res: Response) {
    try {
      const { origin, destination, weight, serviceType } = req.body;

      // Validation
      if (!origin || !origin.lat || !origin.lng) {
        return res.status(400).json({
          success: false,
          error: 'Origin coordinates (lat, lng) are required',
        });
      }

      if (!destination || !destination.lat || !destination.lng) {
        return res.status(400).json({
          success: false,
          error: 'Destination coordinates (lat, lng) are required',
        });
      }

      if (!weight || weight <= 0) {
        return res.status(400).json({
          success: false,
          error: 'Valid cargo weight is required',
        });
      }

      // Run matching algorithm
      const results = await MatchingService.matchCargo({
        origin,
        destination,
        weight,
        serviceType,
      });

      res.json({
        success: true,
        data: results,
        count: results.length,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
}
