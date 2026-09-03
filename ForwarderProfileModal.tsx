import { Fragment } from 'react';
import type { Forwarder, MatchResult } from '../../types/forwarder';

interface ForwarderProfileModalProps {
  forwarder: Forwarder;
  matchResult?: MatchResult;
  isOpen: boolean;
  onClose: () => void;
  onBookingRequest: () => void;
}

export default function ForwarderProfileModal({
  forwarder,
  matchResult,
  isOpen,
  onClose,
  onBookingRequest,
}: ForwarderProfileModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-6 rounded-t-lg">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold mb-2">{forwarder.companyName}</h2>
              {matchResult && (
                <div className="bg-green-500 text-white px-4 py-1 rounded-full inline-block mt-2">
                  <i className="fas fa-magic mr-2"></i>
                  Match Score: {(matchResult.score * 100).toFixed(1)}%
                </div>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Match Breakdown */}
          {matchResult && (
            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-bold text-gray-800 mb-3">Match Detayları</h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-gray-600">Kapasite Skoru</div>
                  <div className="text-2xl font-bold text-blue-600">
                    {(matchResult.capacityScore * 100).toFixed(0)}%
                  </div>
                </div>
                <div>
                  <div className="text-gray-600">Mesafe Skoru</div>
                  <div className="text-2xl font-bold text-green-600">
                    {(matchResult.distanceScore * 100).toFixed(0)}%
                  </div>
                </div>
                <div>
                  <div className="text-gray-600">Rating Skoru</div>
                  <div className="text-2xl font-bold text-yellow-600">
                    {(matchResult.ratingScore * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Services */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-2">Servisler</h3>
            <div className="flex flex-wrap gap-2">
              {forwarder.services.map((service) => (
                <span
                  key={service}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-lg font-medium"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Capacity */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-2">Kapasite</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600">Ton Kapasitesi</div>
                <div className="text-xl font-bold text-primary">
                  {forwarder.capacityTon || 'N/A'} ton
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600">FEU Kapasitesi</div>
                <div className="text-xl font-bold text-primary">
                  {forwarder.capacityFeu || 'N/A'} FEU
                </div>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-2">Değerlendirme</h3>
            <div className="flex items-center space-x-4">
              <div className="text-4xl font-bold text-primary">{forwarder.rating.toFixed(1)}</div>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className={`fas fa-star ${
                      i < Math.floor(forwarder.rating)
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  ></i>
                ))}
              </div>
              <div className="text-gray-600">
                ({forwarder.completedShipments} tamamlanmış sevkiyat)
              </div>
            </div>
          </div>

          {/* Certificates */}
          {forwarder.certificates.length > 0 && (
            <div className="mb-6">
              <h3 className="font-bold text-gray-800 mb-2">Sertifikalar</h3>
              <div className="flex flex-wrap gap-2">
                {forwarder.certificates.map((cert) => (
                  <span
                    key={cert}
                    className="px-3 py-1 bg-green-100 text-green-800 rounded-lg"
                  >
                    <i className="fas fa-certificate mr-2"></i>
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Contact */}
          {forwarder.contact && (
            <div className="mb-6">
              <h3 className="font-bold text-gray-800 mb-2">İletişim</h3>
              <div className="space-y-2">
                {forwarder.contact.phone && (
                  <div className="flex items-center text-gray-600">
                    <i className="fas fa-phone w-5"></i>
                    {forwarder.contact.phone}
                  </div>
                )}
                {forwarder.contact.email && (
                  <div className="flex items-center text-gray-600">
                    <i className="fas fa-envelope w-5"></i>
                    {forwarder.contact.email}
                  </div>
                )}
                {forwarder.contact.website && (
                  <div className="flex items-center text-gray-600">
                    <i className="fas fa-globe w-5"></i>
                    <a
                      href={forwarder.contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {forwarder.contact.website}
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Location */}
          {forwarder.lat && forwarder.lng && (
            <div className="mb-6">
              <h3 className="font-bold text-gray-800 mb-2">Konum</h3>
              <div className="text-gray-600">
                <i className="fas fa-map-marker-alt mr-2"></i>
                {forwarder.lat.toFixed(4)}, {forwarder.lng.toFixed(4)}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 rounded-b-lg flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition font-medium"
          >
            Kapat
          </button>
          <button
            onClick={onBookingRequest}
            className="flex-1 px-6 py-3 bg-accent text-white rounded-lg hover:bg-yellow-500 transition font-medium"
          >
            <i className="fas fa-envelope mr-2"></i>
            Teklif İste
          </button>
        </div>
      </div>
    </div>
  );
}
