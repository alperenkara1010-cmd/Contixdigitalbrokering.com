import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Forwarder } from '../models/Forwarder';

export class ForwarderController {
  // Get repository (lazy initialization)
  static getRepository() {
    return AppDataSource.getRepository(Forwarder);
  }

  // Create forwarder profile
  static async create(req: Request, res: Response) {
    try {
      const { userId, companyName, lat, lng, services, capacityTon, capacityFeu, certificates, contact } = req.body;

      const forwarderRepository = this.getRepository();
      const forwarder = forwarderRepository.create({
        userId,
        companyName,
        lat,
        lng,
        services: services || [],
        capacityTon,
        capacityFeu,
        certificates: certificates || [],
        contact,
      });

      await forwarderRepository.save(forwarder);

      res.status(201).json({
        success: true,
        data: forwarder,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  // Get all forwarders with filters
  static async getAll(req: Request, res: Response) {
    try {
      const {
        originLat,
        originLng,
        destinationLat,
        destinationLng,
        serviceType,
        minCapacity,
        minRating,
        radiusKm,
      } = req.query;

      const forwarderRepository = this.getRepository();
      let query = forwarderRepository.createQueryBuilder('forwarder');

      // Filter by service type
      if (serviceType) {
        query = query.where('forwarder.services @> :serviceType', {
          serviceType: JSON.stringify([serviceType]),
        });
      }

      // Filter by minimum capacity
      if (minCapacity) {
        query = query.andWhere('forwarder.capacityTon >= :minCapacity', {
          minCapacity: parseInt(minCapacity as string),
        });
      }

      // Filter by minimum rating
      if (minRating) {
        query = query.andWhere('forwarder.rating >= :minRating', {
          minRating: parseFloat(minRating as string),
        });
      }

      const forwarders = await query.getMany();

      // Filter by distance radius if origin provided
      let filteredForwarders = forwarders;
      if (originLat && originLng && radiusKm) {
        const originLatNum = parseFloat(originLat as string);
        const originLngNum = parseFloat(originLng as string);
        const radiusKmNum = parseFloat(radiusKm as string);

        filteredForwarders = forwarders.filter((f) => {
          if (!f.lat || !f.lng) return false;
          const distance = calculateDistance(originLatNum, originLngNum, f.lat, f.lng);
          return distance <= radiusKmNum;
        });
      }

      res.json({
        success: true,
        data: filteredForwarders,
        count: filteredForwarders.length,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }

  // Get forwarder by ID
  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const forwarderRepository = this.getRepository();
      const forwarder = await forwarderRepository.findOne({ where: { id } });

      if (!forwarder) {
        return res.status(404).json({
          success: false,
          error: 'Forwarder not found',
        });
      }

      res.json({
        success: true,
        data: forwarder,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
}

// Helper function to calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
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
