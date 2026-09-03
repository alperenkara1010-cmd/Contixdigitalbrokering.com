import mongoose, { Schema, Document } from 'mongoose';

export interface ITrade extends Document {
  offerId: string;
  buyerId: string;
  sellerId: string;
  price: number;
  currency: string;
  route: string; // e.g., "Mersin → Hamburg"
  originPort: string;
  destinationPort: string;
  containerType: string;
  cargoWeight?: number;
  timestamp: Date;
  createdAt: Date;
}

const TradeSchema = new Schema<ITrade>(
  {
    offerId: { type: String, required: true, index: true },
    buyerId: { type: String, required: true, index: true },
    sellerId: { type: String, required: true, index: true },
    price: { type: Number, required: true },
    currency: { type: String, required: true, default: 'USD' },
    route: { type: String, required: true, index: true },
    originPort: { type: String, required: true, index: true },
    destinationPort: { type: String, required: true, index: true },
    containerType: { type: String, required: true },
    cargoWeight: { type: Number },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  {
    timestamps: true,
  }
);

// Compound index for route-based queries
TradeSchema.index({ route: 1, timestamp: -1 });
TradeSchema.index({ timestamp: -1 });

export const Trade = mongoose.model<ITrade>('Trade', TradeSchema);

