import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import ForwarderList from '../components/forwarders/ForwarderList';
import FilterPanel from '../components/forwarders/FilterPanel';
import ForwarderProfileModal from '../components/forwarders/ForwarderProfileModal';
import BookingRequestModal from '../components/forwarders/BookingRequestModal';
import { api } from '../services/api';
import type { Forwarder, MatchResult, CargoFilters } from '../types/forwarder';

// Fix Leaflet default icon issue
import L from 'leaflet';
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function ForwarderDirectory() {
  const [forwarders, setForwarders] = useState<Forwarder[]>([]);
  const [filteredForwarders, setFilteredForwarders] = useState<Forwarder[]>([]);
  const [selectedForwarder, setSelectedForwarder] = useState<Forwarder | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [filters, setFilters] = useState<CargoFilters>({
    origin: { lat: 41.0082, lng: 28.9784 },
    destination: { lat: 52.3676, lng: 4.9041 },
    serviceType: '',
    minCapacity: '',
    minRating: '',
    radiusKm: '',
  });
  const [matchResults, setMatchResults] = useState<MatchResult[]>([]);
  const [cargoWeight, setCargoWeight] = useState<number>(100);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load forwarders
  useEffect(() => {
    loadForwarders();
  }, []);

  // Filter forwarders when filters change
  useEffect(() => {
    if (forwarders.length > 0) {
      applyFilters();
    }
  }, [filters, forwarders]);

  const loadForwarders = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/forwarders');
      setForwarders(response.data.data || []);
      setFilteredForwarders(response.data.data || []);
    } catch (err: any) {
      console.error('Error loading forwarders:', err);
      setError(err.response?.data?.error || 'Forwarder\'lar yüklenemedi');
      // Demo data for testing
      setForwarders([]);
      setFilteredForwarders([]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = async () => {
    try {
      const params: any = {};
      
      if (filters.origin.lat && filters.origin.lng) {
        params.originLat = filters.origin.lat;
        params.originLng = filters.origin.lng;
      }
      
      if (filters.serviceType) params.serviceType = filters.serviceType;
      if (filters.minCapacity) params.minCapacity = filters.minCapacity;
      if (filters.minRating) params.minRating = filters.minRating;
      if (filters.radiusKm) params.radiusKm = filters.radiusKm;

      const response = await api.get('/forwarders', { params });
      setFilteredForwarders(response.data.data || []);
    } catch (error) {
      console.error('Error filtering forwarders:', error);
    }
  };

  const handleMatch = async () => {
    try {
      setError(null);
      const response = await api.post('/match', {
        origin: filters.origin,
        destination: filters.destination,
        weight: cargoWeight,
        serviceType: filters.serviceType || undefined,
      });

      const results: MatchResult[] = response.data.data || [];
      setMatchResults(results);
      
      // Update forwarders list with match scores
      const matchedForwarders = results.map((r) => r.forwarder);
      setFilteredForwarders(matchedForwarders);
    } catch (error: any) {
      console.error('Error matching cargo:', error);
      setError(error.response?.data?.error || 'Eşleştirme yapılamadı');
    }
  };

  const handleViewProfile = (forwarder: Forwarder) => {
    setSelectedForwarder(forwarder);
    setIsProfileModalOpen(true);
  };

  const handleBookingRequest = (forwarder: Forwarder) => {
    setSelectedForwarder(forwarder);
    setIsBookingModalOpen(true);
  };

  // Custom icon for forwarder markers
  const forwarderIcon = new Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">🚢 Forwarder Directory</h1>
          <p className="text-xl opacity-90">
            Akıllı eşleştirme ile yükünüze en uygun taşıyıcıyı bulun
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="container mx-auto px-4 pt-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <strong>Hata:</strong> {error}
            <button 
              onClick={() => setError(null)}
              className="float-right font-bold"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Forwarder'lar yükleniyor...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Panel - Filters & List */}
            <div className="lg:col-span-1 space-y-6">
              {/* Filter Panel */}
              <FilterPanel
                filters={filters}
                onFiltersChange={setFilters}
                cargoWeight={cargoWeight}
                onCargoWeightChange={setCargoWeight}
                onMatch={handleMatch}
                matchResults={matchResults}
              />

              {/* Forwarder List */}
              <ForwarderList
                forwarders={filteredForwarders}
                matchResults={matchResults}
                onViewProfile={handleViewProfile}
                onBookingRequest={handleBookingRequest}
              />
            </div>

            {/* Right Panel - Map */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden" style={{ height: '800px' }}>
                <MapContainer
                  center={[41.0082, 28.9784]}
                  zoom={6}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />

                  {/* Origin Marker */}
                  {filters.origin.lat && filters.origin.lng && (
                    <Marker
                      position={[filters.origin.lat, filters.origin.lng]}
                      icon={new Icon({
                        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
                        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
                        iconSize: [25, 41],
                      })}
                    >
                      <Popup>📍 Origin</Popup>
                    </Marker>
                  )}

                  {/* Destination Marker */}
                  {filters.destination.lat && filters.destination.lng && (
                    <Marker
                      position={[filters.destination.lat, filters.destination.lng]}
                      icon={new Icon({
                        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
                        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
                        iconSize: [25, 41],
                      })}
                    >
                      <Popup>📍 Destination</Popup>
                    </Marker>
                  )}

                  {/* Forwarder Markers */}
                  {filteredForwarders.map((forwarder) => {
                    if (!forwarder.lat || !forwarder.lng) return null;
                    
                    const matchResult = matchResults.find((r) => r.forwarder.id === forwarder.id);
                    
                    return (
                      <Marker
                        key={forwarder.id}
                        position={[forwarder.lat, forwarder.lng]}
                        icon={forwarderIcon}
                        eventHandlers={{
                          click: () => handleViewProfile(forwarder),
                        }}
                      >
                        <Popup>
                          <div className="p-2">
                            <h3 className="font-bold text-blue-600">{forwarder.companyName}</h3>
                            <p className="text-sm text-gray-600">
                              Capacity: {forwarder.capacityTon} tons
                            </p>
                            <p className="text-sm text-gray-600">
                              Rating: {forwarder.rating.toFixed(1)} ⭐
                            </p>
                            {matchResult && (
                              <p className="text-sm font-semibold text-green-600">
                                Match Score: {(matchResult.score * 100).toFixed(1)}%
                              </p>
                            )}
                            <button
                              className="mt-2 px-3 py-1 bg-blue-600 text-white rounded text-xs"
                              onClick={() => handleViewProfile(forwarder)}
                            >
                              View Profile
                            </button>
                          </div>
                        </Popup>
                      </Marker>
                    );
                  })}

                  {/* Route Polyline */}
                  {filters.origin.lat && filters.origin.lng && 
                   filters.destination.lat && filters.destination.lng && (
                    <Polyline
                      positions={[
                        [filters.origin.lat, filters.origin.lng],
                        [filters.destination.lat, filters.destination.lng],
                      ]}
                      color="#FFB703"
                      weight={3}
                      opacity={0.7}
                    />
                  )}
                </MapContainer>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {selectedForwarder && (
        <>
          <ForwarderProfileModal
            forwarder={selectedForwarder}
            matchResult={matchResults.find((r) => r.forwarder.id === selectedForwarder.id)}
            isOpen={isProfileModalOpen}
            onClose={() => setIsProfileModalOpen(false)}
            onBookingRequest={() => {
              setIsProfileModalOpen(false);
              setIsBookingModalOpen(true);
            }}
          />

          <BookingRequestModal
            forwarder={selectedForwarder}
            origin={filters.origin}
            destination={filters.destination}
            isOpen={isBookingModalOpen}
            onClose={() => setIsBookingModalOpen(false)}
          />
        </>
      )}
    </div>
  );
}