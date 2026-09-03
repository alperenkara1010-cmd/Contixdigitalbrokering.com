import { MatchResult } from '../../types/trading';

interface AIRecommendationProps {
  recommendations: MatchResult[];
  onSelectOffer: (offer: MatchResult['offer']) => void;
}

export default function AIRecommendation({ recommendations, onSelectOffer }: AIRecommendationProps) {
  if (recommendations.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">AI Recommendations</h3>
        <p className="text-gray-500">No recommendations available. Try adjusting your filters.</p>
      </div>
    );
  }

  const bestOverall = recommendations.find((r) => r.badges.bestOverall);
  const cheapest = recommendations.find((r) => r.badges.cheapest);
  const fastest = recommendations.find((r) => r.badges.fastest);
  const mostReliable = recommendations.find((r) => r.badges.mostReliable);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <span className="text-purple-600">🤖</span>
        AI Recommendations
      </h3>

      <div className="space-y-4">
        {bestOverall && (
          <div
            className="p-4 border-2 border-purple-500 rounded-lg cursor-pointer hover:bg-purple-50 transition-colors"
            onClick={() => onSelectOffer(bestOverall.offer)}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full mr-2">
                  Best Overall
                </span>
                <span className="text-sm font-medium">
                  {bestOverall.offer.originPort} → {bestOverall.offer.destinationPort}
                </span>
              </div>
              <span className="text-lg font-bold">
                {bestOverall.offer.price.toLocaleString()} {bestOverall.offer.currency}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-gray-500">AI Score:</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full"
                  style={{ width: `${bestOverall.score * 100}%` }}
                />
              </div>
              <span className="text-xs font-medium">{(bestOverall.score * 100).toFixed(0)}%</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {cheapest && (
            <div
              className="p-3 border border-green-300 rounded-lg cursor-pointer hover:bg-green-50 transition-colors"
              onClick={() => onSelectOffer(cheapest.offer)}
            >
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full mb-2 inline-block">
                Cheapest
              </span>
              <div className="mt-1">
                <div className="text-lg font-bold text-green-700">
                  {cheapest.offer.price.toLocaleString()} {cheapest.offer.currency}
                </div>
                <div className="text-xs text-gray-500">
                  {cheapest.offer.carrierName}
                </div>
              </div>
            </div>
          )}

          {fastest && (
            <div
              className="p-3 border border-blue-300 rounded-lg cursor-pointer hover:bg-blue-50 transition-colors"
              onClick={() => onSelectOffer(fastest.offer)}
            >
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full mb-2 inline-block">
                Fastest
              </span>
              <div className="mt-1">
                <div className="text-lg font-bold text-blue-700">
                  {fastest.offer.transitTimeDays} days
                </div>
                <div className="text-xs text-gray-500">
                  {fastest.offer.carrierName}
                </div>
              </div>
            </div>
          )}

          {mostReliable && (
            <div
              className="p-3 border border-yellow-300 rounded-lg cursor-pointer hover:bg-yellow-50 transition-colors"
              onClick={() => onSelectOffer(mostReliable.offer)}
            >
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full mb-2 inline-block">
                Most Reliable
              </span>
              <div className="mt-1">
                <div className="text-lg font-bold text-yellow-700">
                  {mostReliable.offer.carrierRating.toFixed(1)} / 5.0
                </div>
                <div className="text-xs text-gray-500">
                  {mostReliable.offer.carrierName}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

