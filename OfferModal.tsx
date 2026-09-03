import { Offer } from '../../types/trading';

interface OfferModalProps {
  offer: Offer;
  isOpen: boolean;
  onClose: () => void;
  onAccept?: () => void;
  onBid?: () => void;
}

export default function OfferModal({ offer, isOpen, onClose, onAccept, onBid }: OfferModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold">Offer Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          {/* Route */}
          <div>
            <h3 className="text-lg font-semibold mb-2">
              {offer.originPort} → {offer.destinationPort}
            </h3>
          </div>

          {/* Price */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-gray-900">
                {offer.price.toLocaleString()}
              </span>
              <span className="text-xl text-gray-600">{offer.currency}</span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-gray-500">Container Type:</span>
              <span className="ml-2 font-medium">{offer.containerType}</span>
            </div>
            <div>
              <span className="text-gray-500">Transit Time:</span>
              <span className="ml-2 font-medium">{offer.transitTimeDays} days</span>
            </div>
            <div>
              <span className="text-gray-500">Carrier:</span>
              <span className="ml-2 font-medium">{offer.carrierName}</span>
            </div>
            <div>
              <span className="text-gray-500">Carrier Rating:</span>
              <span className="ml-2 font-medium">
                {offer.carrierRating.toFixed(1)} / 5.0
              </span>
            </div>
            <div>
              <span className="text-gray-500">Capacity:</span>
              <span className="ml-2 font-medium">{offer.capacityFEU} FEU</span>
            </div>
            <div>
              <span className="text-gray-500">Service Frequency:</span>
              <span className="ml-2 font-medium">{offer.serviceFrequency}</span>
            </div>
            <div>
              <span className="text-gray-500">Valid Until:</span>
              <span className="ml-2 font-medium">
                {new Date(offer.validUntil).toLocaleDateString()}
              </span>
            </div>
            <div>
              <span className="text-gray-500">Status:</span>
              <span className={`ml-2 font-medium ${
                offer.status === 'active' ? 'text-green-600' :
                offer.status === 'full' ? 'text-orange-600' : 'text-red-600'
              }`}>
                {offer.status.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Notes */}
          {offer.notes && (
            <div>
              <span className="text-gray-500">Notes:</span>
              <p className="mt-1 text-gray-900">{offer.notes}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            {onAccept && offer.status === 'active' && (
              <button
                onClick={onAccept}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Accept Offer
              </button>
            )}
            {onBid && offer.status === 'active' && (
              <button
                onClick={onBid}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Place Bid
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

