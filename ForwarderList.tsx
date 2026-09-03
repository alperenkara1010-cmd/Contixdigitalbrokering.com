import type { Forwarder, MatchResult } from '../../types/forwarder';

interface ForwarderListProps {
  forwarders: Forwarder[];
  matchResults: MatchResult[];
  onViewProfile: (forwarder: Forwarder) => void;
  onBookingRequest: (forwarder: Forwarder) => void;
}

export default function ForwarderList({
  forwarders,
  matchResults,
  onViewProfile,
  onBookingRequest,
}: ForwarderListProps) {
  const getMatchScore = (forwarderId: string): number | undefined => {
    const match = matchResults.find((r) => r.forwarder.id === forwarderId);
    return match?.score;
  };

  const getStarRating = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <i key={i} className="fas fa-star text-yellow-400"></i>
        ))}
        {hasHalfStar && <i className="fas fa-star-half-alt text-yellow-400"></i>}
        {[...Array(5 - fullStars - (hasHalfStar ? 1 : 0))].map((_, i) => (
          <i key={i} className="far fa-star text-gray-300"></i>
        ))}
        <span className="ml-2 text-sm text-gray-600">{rating.toFixed(1)}</span>
      </div>
    );
  };

  if (forwarders.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center text-gray-500">
        <i className="fas fa-search text-4xl mb-4 opacity-50"></i>
        <p>Forwarder bulunamadı</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        🚢 Forwarder Listesi ({forwarders.length})
      </h2>
      
      <div className="space-y-4 max-h-[600px] overflow-y-auto">
        {forwarders.map((forwarder) => {
          const matchScore = getMatchScore(forwarder.id);
          
          return (
            <div
              key={forwarder.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-primary">{forwarder.companyName}</h3>
                {matchScore !== undefined && (
                  <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">
                    {(matchScore * 100).toFixed(0)}% Match
                  </div>
                )}
              </div>

              {/* Services */}
              <div className="mb-2">
                <div className="flex flex-wrap gap-1">
                  {forwarder.services.map((service) => (
                    <span
                      key={service}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="space-y-1 text-sm text-gray-600 mb-3">
                <div className="flex items-center">
                  <i className="fas fa-weight-hanging w-5"></i>
                  <span>Kapasite: {forwarder.capacityTon || 'N/A'} ton</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-star w-5"></i>
                  {getStarRating(forwarder.rating)}
                </div>
                <div className="flex items-center">
                  <i className="fas fa-map-marker-alt w-5"></i>
                  <span>
                    {forwarder.lat?.toFixed(4)}, {forwarder.lng?.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-check-circle w-5"></i>
                  <span>{forwarder.completedShipments} tamamlanmış sevkiyat</span>
                </div>
              </div>

              {/* Certificates */}
              {forwarder.certificates.length > 0 && (
                <div className="mb-3">
                  <div className="flex flex-wrap gap-1">
                    {forwarder.certificates.map((cert) => (
                      <span
                        key={cert}
                        className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => onViewProfile(forwarder)}
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium"
                >
                  <i className="fas fa-eye mr-2"></i>
                  Profil
                </button>
                <button
                  onClick={() => onBookingRequest(forwarder)}
                  className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-yellow-500 transition text-sm font-medium"
                >
                  <i className="fas fa-envelope mr-2"></i>
                  Teklif İste
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
