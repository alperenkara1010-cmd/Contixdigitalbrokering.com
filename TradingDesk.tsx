import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import OfferCard from '../components/trading/OfferCard';
import BidModal from '../components/trading/BidModal';
import OfferModal from '../components/trading/OfferModal';
import RouteFilter from '../components/trading/RouteFilter';
import AIRecommendation from '../components/trading/AIRecommendation';
import { offerApi, bidApi, tradeApi, matchingApi } from '../services/trading.api';
import { subscribeToRoute } from '../services/socket';
import type {
  Offer,
  Bid,
  Trade,
  MatchResult,
  OfferFilters,
  RouteStats,
  DepthOfMarket,
  BidFormData,
} from '../types/trading';

export default function TradingDesk() {
  // State
  const [offers, setOffers] = useState<Offer[]>([]);
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [routeStats, setRouteStats] = useState<RouteStats | null>(null);
  const [dom, setDom] = useState<DepthOfMarket | null>(null);
  const [filters, setFilters] = useState<OfferFilters>({ status: 'active' });
  const [selectedRoute, setSelectedRoute] = useState<string>('');
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [bidOffer, setBidOffer] = useState<Offer | null>(null);
  const [isBidModalOpen, setIsBidModalOpen] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [watchlist, setWatchlist] = useState<Set<string>>(new Set());
  const [compareList, setCompareList] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'offers' | 'trades' | 'dom'>('offers');

  // Load data
  useEffect(() => {
    loadOffers();
    loadBids();
    loadTrades();
  }, [filters]);

  // Load matches when filters change
  useEffect(() => {
    if (Object.keys(filters).length > 0 && filters.status === 'active') {
      loadMatches();
    }
  }, [filters]);

  // Subscribe to route updates
  useEffect(() => {
    if (!selectedRoute) return;

    const unsubscribe = subscribeToRoute(selectedRoute, {
      onNewOffer: (offer: Offer) => {
        setOffers((prev) => [offer, ...prev]);
        toast.success('New offer available!');
      },
      onNewBid: (bid: Bid) => {
        setBids((prev) => [bid, ...prev]);
        toast.info('New bid placed!');
      },
      onPriceChange: (data: { offerId: string; newPrice: number }) => {
        setOffers((prev) =>
          prev.map((o) => (o._id === data.offerId ? { ...o, price: data.newPrice } : o))
        );
        toast.info('Price updated!');
      },
      onCompletedTrade: (trade: Trade) => {
        setTrades((prev) => [trade, ...prev]);
        toast.success('Trade completed!');
        loadRouteStats();
      },
    });

    loadRouteStats();
    loadDOM();

    return unsubscribe;
  }, [selectedRoute]);

  // Auto-refresh DOM and stats every 10 seconds
  useEffect(() => {
    if (!selectedRoute) return;
    const interval = setInterval(() => {
      loadRouteStats();
      loadDOM();
    }, 10000);
    return () => clearInterval(interval);
  }, [selectedRoute]);

  const loadOffers = async () => {
    try {
      setLoading(true);
      const response = await offerApi.getAll(filters);
      setOffers(response.data);
    } catch (error: any) {
      toast.error('Failed to load offers: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  const loadMatches = async () => {
    try {
      const response = await matchingApi.matchOffers(filters);
      setMatches(response.data);
    } catch (error: any) {
      console.error('Failed to load matches:', error);
    }
  };

  const loadBids = async () => {
    try {
      const params: any = { status: 'pending' };
      if (selectedRoute) params.route = selectedRoute;
      const response = await bidApi.getAll(params);
      setBids(response.data);
    } catch (error: any) {
      console.error('Failed to load bids:', error);
    }
  };

  const loadTrades = async () => {
    try {
      const params: any = { limit: 20 };
      if (selectedRoute) params.route = selectedRoute;
      const response = await tradeApi.getAll(params);
      setTrades(response.data);
    } catch (error: any) {
      console.error('Failed to load trades:', error);
    }
  };

  const loadRouteStats = async () => {
    if (!selectedRoute) return;
    try {
      const response = await tradeApi.getRouteStats(selectedRoute);
      setRouteStats(response.data);
    } catch (error: any) {
      console.error('Failed to load route stats:', error);
    }
  };

  const loadDOM = async () => {
    if (!selectedRoute) return;
    try {
      const response = await matchingApi.getDepthOfMarket(selectedRoute);
      setDom(response.data);
    } catch (error: any) {
      console.error('Failed to load DOM:', error);
    }
  };

  const handleBid = (offer: Offer) => {
    setBidOffer(offer);
    setIsBidModalOpen(true);
  };

  const handleSubmitBid = async (data: BidFormData) => {
    try {
      await bidApi.create(data);
      toast.success('Bid placed successfully!');
      loadBids();
      loadRouteStats();
      loadDOM();
    } catch (error: any) {
      toast.error('Failed to place bid: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleAcceptOffer = async (offer: Offer) => {
    try {
      // Create trade directly (instant booking)
      await tradeApi.create({
        offerId: offer._id,
        buyerId: 'current-user-id', // Replace with actual user ID
        price: offer.price,
        currency: offer.currency,
      });
      toast.success('Offer accepted! Trade created.');
      loadTrades();
      loadRouteStats();
      loadDOM();
    } catch (error: any) {
      toast.error('Failed to accept offer: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleWatchlist = (offer: Offer) => {
    setWatchlist((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(offer._id)) {
        newSet.delete(offer._id);
        toast.success('Removed from watchlist');
      } else {
        newSet.add(offer._id);
        toast.success('Added to watchlist');
      }
      return newSet;
    });
  };

  const handleCompare = (offer: Offer) => {
    setCompareList((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(offer._id)) {
        newSet.delete(offer._id);
      } else {
        if (newSet.size >= 5) {
          toast.error('You can compare up to 5 offers');
          return prev;
        }
        newSet.add(offer._id);
      }
      return newSet;
    });
  };

  const handleViewOffer = (offer: Offer) => {
    setSelectedOffer(offer);
    setIsOfferModalOpen(true);
  };

  // Extract unique routes from offers
  const routes = Array.from(
    new Set(offers.map((o) => `${o.originPort} → ${o.destinationPort}`))
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Trading Desk</h1>
          <p className="text-gray-600">Real-time freight offers and trading</p>
        </div>

        {/* Route Selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Route to Monitor
          </label>
          <select
            value={selectedRoute}
            onChange={(e) => setSelectedRoute(e.target.value)}
            className="w-full md:w-auto border border-gray-300 rounded-md px-4 py-2"
          >
            <option value="">All Routes</option>
            {routes.map((route) => (
              <option key={route} value={route}>
                {route}
              </option>
            ))}
          </select>
        </div>

        {/* Bid/Ask Panel & Route Stats */}
        {selectedRoute && routeStats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
              <div className="text-sm text-gray-500 mb-1">Lowest Ask</div>
              <div className="text-2xl font-bold text-red-600">
                {routeStats.lowestAsk
                  ? `${routeStats.lowestAsk.toLocaleString()} USD`
                  : 'N/A'}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
              <div className="text-sm text-gray-500 mb-1">Highest Bid</div>
              <div className="text-2xl font-bold text-green-600">
                {routeStats.highestBid
                  ? `${routeStats.highestBid.toLocaleString()} USD`
                  : 'N/A'}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
              <div className="text-sm text-gray-500 mb-1">Spread</div>
              <div className="text-2xl font-bold text-gray-900">
                {routeStats.spread ? `${routeStats.spread.toLocaleString()} USD` : 'N/A'}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {routeStats.offerCount} offers • {routeStats.bidCount} bids
              </div>
            </div>
          </div>
        )}

        {/* AI Recommendations */}
        {matches.length > 0 && (
          <div className="mb-6">
            <AIRecommendation
              recommendations={matches}
              onSelectOffer={(offer) => handleViewOffer(offer)}
            />
          </div>
        )}

        {/* Filters */}
        <div className="mb-6">
          <RouteFilter filters={filters} onChange={setFilters} />
        </div>

        {/* Tabs */}
        <div className="mb-4 border-b border-gray-200">
          <nav className="flex gap-4">
            <button
              onClick={() => setActiveTab('offers')}
              className={`py-2 px-4 border-b-2 ${
                activeTab === 'offers'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Offers ({offers.length})
            </button>
            <button
              onClick={() => setActiveTab('trades')}
              className={`py-2 px-4 border-b-2 ${
                activeTab === 'trades'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Recent Trades ({trades.length})
            </button>
            <button
              onClick={() => setActiveTab('dom')}
              className={`py-2 px-4 border-b-2 ${
                activeTab === 'dom'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Depth of Market
            </button>
          </nav>
        </div>

        {/* Content */}
        {activeTab === 'offers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full text-center py-12">Loading offers...</div>
            ) : offers.length === 0 ? (
              <div className="col-span-full text-center py-12 text-gray-500">
                No offers found. Try adjusting your filters.
              </div>
            ) : (
              offers.map((offer) => {
                const match = matches.find((m) => m.offer._id === offer._id);
                return (
                  <OfferCard
                    key={offer._id}
                    offer={match || offer}
                    showBadges={!!match}
                    onBid={handleBid}
                    onAccept={handleAcceptOffer}
                    onWatchlist={handleWatchlist}
                    onView={handleViewOffer}
                  />
                );
              })
            )}
          </div>
        )}

        {activeTab === 'trades' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Route
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Buyer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Seller
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {trades.map((trade) => (
                  <tr key={trade._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {trade.route}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {trade.price.toLocaleString()} {trade.currency}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {trade.buyerId.substring(0, 8)}...
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {trade.sellerId.substring(0, 8)}...
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(trade.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {trades.length === 0 && (
              <div className="text-center py-12 text-gray-500">No trades yet</div>
            )}
          </div>
        )}

        {activeTab === 'dom' && dom && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="grid grid-cols-2 gap-8 p-6">
              {/* Asks */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-red-600">Asks (Sellers)</h3>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Price</th>
                      <th className="text-left py-2">Qty</th>
                      <th className="text-left py-2">Carrier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dom.asks.map((ask, idx) => (
                      <tr key={idx} className="border-b">
                        <td className="py-2 font-medium">{ask.price.toLocaleString()}</td>
                        <td className="py-2">{ask.qty}</td>
                        <td className="py-2 text-gray-600">{ask.carrier}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Bids */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-green-600">Bids (Buyers)</h3>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Price</th>
                      <th className="text-left py-2">Qty</th>
                      <th className="text-left py-2">Shipper</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dom.bids.map((bid, idx) => (
                      <tr key={idx} className="border-b">
                        <td className="py-2 font-medium">{bid.price.toLocaleString()}</td>
                        <td className="py-2">{bid.qty}</td>
                        <td className="py-2 text-gray-600">{bid.shipper}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {dom.asks.length === 0 && dom.bids.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No market data available. Select a route first.
              </div>
            )}
          </div>
        )}

        {/* Compare Drawer */}
        {compareList.size > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg p-4 z-40">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <span className="text-sm font-medium">
                Comparing {compareList.size} offer(s)
              </span>
              <button
                onClick={() => setCompareList(new Set())}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {isBidModalOpen && bidOffer && (
        <BidModal
          offer={bidOffer}
          isOpen={isBidModalOpen}
          onClose={() => setIsBidModalOpen(false)}
          onSubmit={handleSubmitBid}
        />
      )}

      {isOfferModalOpen && selectedOffer && (
        <OfferModal
          offer={selectedOffer}
          isOpen={isOfferModalOpen}
          onClose={() => setIsOfferModalOpen(false)}
          onBid={() => {
            setIsOfferModalOpen(false);
            handleBid(selectedOffer);
          }}
          onAccept={() => {
            setIsOfferModalOpen(false);
            handleAcceptOffer(selectedOffer);
          }}
        />
      )}
    </div>
  );
}

