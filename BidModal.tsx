import { useState } from 'react';
import { Offer, BidFormData } from '../../types/trading';

interface BidModalProps {
  offer: Offer;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: BidFormData) => void;
}

export default function BidModal({ offer, isOpen, onClose, onSubmit }: BidModalProps) {
  const [formData, setFormData] = useState<BidFormData>({
    offerId: offer._id,
    price: offer.price * 0.9, // Default to 10% below offer price
    currency: offer.currency,
    cargoWeight: undefined,
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold mb-4">Place Bid</h2>
        <p className="text-gray-600 mb-4">
          Route: {offer.originPort} → {offer.destinationPort}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Bid Price
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                className="flex-1 border border-gray-300 rounded-md px-3 py-2"
                required
              />
              <select
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="TRY">TRY</option>
              </select>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Offer price: {offer.price.toLocaleString()} {offer.currency}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cargo Weight (tons) - Optional
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.cargoWeight || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  cargoWeight: e.target.value ? parseFloat(e.target.value) : undefined,
                })
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes - Optional
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Submit Bid
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

