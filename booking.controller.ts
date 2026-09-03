import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Booking, BookingStatus } from '../models/Booking';

export class BookingController {
  // Get repository (lazy initialization)
  static getRepository() {
    return AppDataSource.getRepository(Booking);
  }

  // Create booking request
  static async create(req: Request, res: Response) {
    try {
      const {
        shipperId,
        forwarderId,
        cargoWeight,
        serviceType,
        containerType,
        notes,
        originLat,
        originLng,
        destLat,
        destLng,
      } = req.body;

      const bookingRepository = this.getRepository();
      const booking = bookingRepository.create({
        shipperId,
        forwarderId,
        cargoWeight,
        serviceType,
        containerType,
        notes,
        originLat,
        originLng,
        destLat,
        destLng,
        status: BookingStatus.PENDING,
      });

      await bookingRepository.save(booking);

      res.status(201).json({
        success: true,
        data: booking,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  // Get bookings
  static async getAll(req: Request, res: Response) {
    try {
      const { forwarderId, shipperId, status } = req.query;

      const bookingRepository = this.getRepository();
      let query = bookingRepository.createQueryBuilder('booking');

      if (forwarderId) {
        query = query.where('booking.forwarderId = :forwarderId', { forwarderId });
      }

      if (shipperId) {
        query = query.andWhere('booking.shipperId = :shipperId', { shipperId });
      }

      if (status) {
        query = query.andWhere('booking.status = :status', { status });
      }

      const bookings = await query.orderBy('booking.createdAt', 'DESC').getMany();

      res.json({
        success: true,
        data: bookings,
        count: bookings.length,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
}
