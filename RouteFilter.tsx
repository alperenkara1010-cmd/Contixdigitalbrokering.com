import { OfferFilters } from '../../types/trading';

interface RouteFilterProps {
  filters: OfferFilters;
  onChange: (filters: OfferFilters) => void;
}

const CONTAINER_TYPES = ['FCL', 'LCL', 'Reefer', 'ISO Tank'] as const;
const POPULAR_PORTS = [
  'Mersin', 'Istanbul', 'Izmir', 'Hamburg', 'Rotterdam', 'Antwerp',
  'Shanghai', 'Singapore', 'Hong Kong', 'Los Angeles', 'New York',
];

export default function RouteFilter({ filters, onChange }: RouteFilterProps) {
  const updateFilter = (key: keyof OfferFilters, value: any) => {
    onChange({ ...filters, [key]: value || undefined });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-lg font-semibold mb-4">Filters</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Origin Port */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Origin Port
          </label>
          <input
            type="text"
            list="originPorts"
            value={filters.originPort || ''}
            onChange={(e) => updateFilter('originPort', e.target.value)}
            placeholder="Select or type origin port"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
          <datalist id="originPorts">
            {POPULAR_PORTS.map((port) => (
              <option key={port} value={port} />
            ))}
          </datalist>
        </div>

        {/* Destination Port */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Destination Port
          </label>
          <input
            type="text"
            list="destPorts"
            value={filters.destinationPort || ''}
            onChange={(e) => updateFilter('destinationPort', e.target.value)}
            placeholder="Select or type destination port"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
          <datalist id="destPorts">
            {POPULAR_PORTS.map((port) => (
              <option key={port} value={port} />
            ))}
          </datalist>
        </div>

        {/* Container Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Container Type
          </label>
          <select
            value={filters.containerType || ''}
            onChange={(e) => updateFilter('containerType', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="">All Types</option>
            {CONTAINER_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Carrier Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Carrier Name
          </label>
          <input
            type="text"
            value={filters.carrierName || ''}
            onChange={(e) => updateFilter('carrierName', e.target.value)}
            placeholder="Filter by carrier"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Min Price
          </label>
          <input
            type="number"
            value={filters.minPrice || ''}
            onChange={(e) => updateFilter('minPrice', e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="Min price"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Max Price
          </label>
          <input
            type="number"
            value={filters.maxPrice || ''}
            onChange={(e) => updateFilter('maxPrice', e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="Max price"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => onChange({})}
        className="mt-4 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50"
      >
        Clear All Filters
      </button>
    </div>
  );
}

