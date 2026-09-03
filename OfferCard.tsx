import { Offer, MatchResult } from '../../types/trading';

interface OfferCardProps {
  offer: Offer | MatchResult;
  onBid?: (offer: Offer) => void;
  onAccept?: (offer: Offer) => void;
  onWatchlist?: (offer: Offer) => void;
  onView?: (offer: Offer) => void;
  showBadges?: boolean;
}

export default function OfferCard({
  offer,
  onBid,
  onAccept,
  onWatchlist,
  onView,
  showBadges = false,
}: OfferCardProps) {
  const actualOffer = 'offer' in offer ? offer.offer : offer;
  const badges = 'badges' in offer ? offer.badges : {};
  const score = 'score' in offer ? offer.score : undefined;

  const route = `${actualOffer.originPort} → ${actualOffer.destinationPort}`;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{route}</h3>
          <p className="text-sm text-gray-500">{actualOffer.carrierName}</p>
        </div>
        {showBadges && (
          <div className="flex gap-2 flex-wrap">
            {badges.bestOverall && (
              <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">Best Overall</span>
            )}
            {badges.cheapest && (
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Cheapest</span>
            )}
            {badges.fastest && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Fastest</span>
            )}
            {badges.mostReliable && (
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Most Reliable</span>
            )}
          </div>
        )}
      </div>

      {/* Price */}
      <div className="mb-4">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-gray-900">
            {actualOffer.price.toLocaleString()}
          </span>
          <span className="text-gray-600">{actualOffer.currency}</span>
        </div>
        {score !== undefined && (
          <div className="mt-2">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">AI Score:</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full"
                  style={{ width: `${score * 100}%` }}
                />
              </div>
              <span className="text-sm font-medium">{(score * 100).toFixed(0)}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <span className="text-gray-500">Container:</span>
          <span className="ml-2 font-medium">{actualOffer.containerType}</span>
        </div>
        <div>
          <span className="text-gray-500">Transit:</span>
          <span className="ml-2 font-medium">{actualOffer.transitTimeDays} days</span>
        </div>
        <div>
          <span className="text-gray-500">Capacity:</span>
          <span className="ml-2 font-medium">{actualOffer.capacityFEU} FEU</span>
        </div>
        <div>
          <span className="text-gray-500">Rating:</span>
          <span className="ml-2 font-medium">
            {actualOffer.carrierRating.toFixed(1)} / 5.0
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-4">
        {onBid && (
          <button
            onClick={() => onBid(actualOffer)}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Bid
          </button>
        )}
        {onAccept && (
          <button
            onClick={() => onAccept(actualOffer)}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Accept
          </button>
        )}
        {onWatchlist && (
          <button
            onClick={() => onWatchlist(actualOffer)}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            ⭐
          </button>
        )}
        {onView && (
          <button
            onClick={() => onView(actualOffer)}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            View
          </button>
        )}
      </div>
    </div>
  );
}

