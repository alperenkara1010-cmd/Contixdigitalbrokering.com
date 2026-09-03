import mongoose, { Schema, Document } from 'mongoose';

export interface IBid extends Document {
  offerId: string;
  bidderId: string;
  price: number;
  currency: string;
  cargoWeight?: number;
  notes?: string;
  status: 'pending' | 'accepted' | 'rejected' | 'expired';
  timestamp: Date;
  createdAt: Date;
}

const BidSchema = new Schema<IBid>(
  {
    offerId: { type: String, required: true, index: true },
    bidderId: { type: String, required: true, index: true },
    price: { type: Number, required: true },
    currency: { type: String, required: true, default: 'USD' },
    cargoWeight: { type: Number },
    notes: { type: String },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'expired'],
      default: 'pending',
      index: true,
    },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  {
    timestamps: true,
  }
);

// Compound index for route-based queries
BidSchema.index({ offerId: 1, status: 1, price: -1 });

export const Bid = mongoose.model<IBid>('Bid', BidSchema);

