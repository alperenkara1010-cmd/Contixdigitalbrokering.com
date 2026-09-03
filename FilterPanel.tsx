import { useState } from 'react';
import type { CargoFilters, MatchResult } from '../../types/forwarder';

interface FilterPanelProps {
  filters: CargoFilters;
  onFiltersChange: (filters: CargoFilters) => void;
  cargoWeight: number;
  onCargoWeightChange: (weight: number) => void;
  onMatch: () => void;
  matchResults: MatchResult[];
}

export default function FilterPanel({
  filters,
  onFiltersChange,
  cargoWeight,
  onCargoWeightChange,
  onMatch,
  matchResults,
}: FilterPanelProps) {
  const updateFilter = (key: keyof CargoFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const updateLocation = (type: 'origin' | 'destination', key: 'lat' | 'lng', value: number) => {
    onFiltersChange({
      ...filters,
      [type]: { ...filters[type], [key]: value },
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">🔍 Filtreler</h2>

      {/* Cargo Weight */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Yük Ağırlığı (Ton)
        </label>
        <input
          type="number"
          value={cargoWeight}
          onChange={(e) => onCargoWeightChange(parseFloat(e.target.value) || 0)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="100"
        />
      </div>

      {/* Origin */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Çıkış Limanı</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            step="any"
            value={filters.origin.lat}
            onChange={(e) => updateLocation('origin', 'lat', parseFloat(e.target.value) || 0)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            placeholder="Lat (41.0082)"
          />
          <input
            type="number"
            step="any"
            value={filters.origin.lng}
            onChange={(e) => updateLocation('origin', 'lng', parseFloat(e.target.value) || 0)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            placeholder="Lng (28.9784)"
          />
        </div>
      </div>

      {/* Destination */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Varış Limanı</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            step="any"
            value={filters.destination.lat}
            onChange={(e) => updateLocation('destination', 'lat', parseFloat(e.target.value) || 0)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            placeholder="Lat (52.3676)"
          />
          <input
            type="number"
            step="any"
            value={filters.destination.lng}
            onChange={(e) => updateLocation('destination', 'lng', parseFloat(e.target.value) || 0)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            placeholder="Lng (4.9041)"
          />
        </div>
      </div>

      {/* Service Type */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Servis Tipi</label>
        <select
          value={filters.serviceType}
          onChange={(e) => updateFilter('serviceType', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
        >
          <option value="">Tümü</option>
          <option value="FCL">FCL</option>
          <option value="LCL">LCL</option>
          <option value="Reefer">Reefer</option>
          <option value="Air Cargo">Air Cargo</option>
          <option value="Trucking">Trucking</option>
          <option value="Customs">Customs</option>
        </select>
      </div>

      {/* Min Capacity */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Min Kapasite (Ton)</label>
        <input
          type="number"
          value={filters.minCapacity}
          onChange={(e) => updateFilter('minCapacity', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          placeholder="Opsiyonel"
        />
      </div>

      {/* Min Rating */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Min Rating</label>
        <input
          type="number"
          step="0.1"
          min="0"
          max="5"
          value={filters.minRating}
          onChange={(e) => updateFilter('minRating', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          placeholder="Opsiyonel (0-5)"
        />
      </div>

      {/* Radius */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Mesafe Yarıçapı (km)</label>
        <input
          type="number"
          value={filters.radiusKm}
          onChange={(e) => updateFilter('radiusKm', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          placeholder="Opsiyonel"
        />
      </div>

      {/* Match Button */}
      <button
        onClick={onMatch}
        className="w-full bg-gradient-to-r from-primary to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        <i className="fas fa-magic mr-2"></i>
        AI ile Eşleştir
      </button>

      {/* Match Results Summary */}
      {matchResults.length > 0 && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm font-semibold text-green-800">
            ✅ {matchResults.length} forwarder eşleşti
          </p>
          <p className="text-xs text-green-600 mt-1">
            En yüksek skor: {(matchResults[0]?.score * 100).toFixed(1)}%
          </p>
        </div>
      )}
    </div>
  );
}
