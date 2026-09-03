import mongoose, { Schema, Document } from 'mongoose';

export interface IOffer extends Document {
  forwarderId: string;
  originPort: string;
  destinationPort: string;
  containerType: 'FCL' | 'LCL' | 'Reefer' | 'ISO Tank';
  price: number;
  currency: string;
  transitTimeDays: number;
  validUntil: Date;
  carrierName: string;
  capacityFEU: number;
  serviceFrequency: string;
  notes?: string;
  carrierRating: number;
  status: 'active' | 'full' | 'expired';
  createdAt: Date;
  updatedAt: Date;
}

const OfferSchema = new Schema<IOffer>(
  {
    forwarderId: { type: String, required: true, index: true },
    originPort: { type: String, required: true, index: true },
    destinationPort: { type: String, required: true, index: true },
    containerType: {
      type: String,
      enum: ['FCL', 'LCL', 'Reefer', 'ISO Tank'],
      required: true,
      index: true,
    },
    price: { type: Number, required: true, index: true },
    currency: { type: String, required: true, default: 'USD' },
    transitTimeDays: { type: Number, required: true },
    validUntil: { type: Date, required: true, index: true },
    carrierName: { type: String, required: true },
    capacityFEU: { type: Number, required: true },
    serviceFrequency: { type: String, required: true },
    notes: { type: String },
    carrierRating: { type: Number, required: true, min: 0, max: 5, default: 0 },
    status: {
      type: String,
      enum: ['active', 'full', 'expired'],
      default: 'active',
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes for common queries
OfferSchema.index({ originPort: 1, destinationPort: 1, containerType: 1, status: 1 });
OfferSchema.index({ price: 1, status: 1 });
OfferSchema.index({ transitTimeDays: 1, status: 1 });

export const Offer = mongoose.model<IOffer>('Offer', OfferSchema);

