import { io, Socket } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000';

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ['websocket'],
      autoConnect: true,
    });
  }
  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

// Trading-specific socket events
export function subscribeToRoute(route: string, callbacks: {
  onNewOffer?: (offer: any) => void;
  onNewBid?: (bid: any) => void;
  onPriceChange?: (data: any) => void;
  onCompletedTrade?: (trade: any) => void;
}) {
  const s = getSocket();
  
  s.emit('subscribe-route', route);
  
  if (callbacks.onNewOffer) {
    s.on('new-offer', callbacks.onNewOffer);
  }
  if (callbacks.onNewBid) {
    s.on('new-bid', callbacks.onNewBid);
  }
  if (callbacks.onPriceChange) {
    s.on('price-change', callbacks.onPriceChange);
  }
  if (callbacks.onCompletedTrade) {
    s.on('completed-trade', callbacks.onCompletedTrade);
  }
  
  return () => {
    s.emit('unsubscribe-route', route);
    if (callbacks.onNewOffer) s.off('new-offer', callbacks.onNewOffer);
    if (callbacks.onNewBid) s.off('new-bid', callbacks.onNewBid);
    if (callbacks.onPriceChange) s.off('price-change', callbacks.onPriceChange);
    if (callbacks.onCompletedTrade) s.off('completed-trade', callbacks.onCompletedTrade);
  };
}

