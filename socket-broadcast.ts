import { getSocketInstance } from './socket-instance';

export function broadcastTradingEvent(event: string, data: any, route?: string) {
  const io = getSocketInstance();
  if (!io) return;
  
  if (route) {
    io.to(`route:${route}`).emit(event, data);
  } else {
    io.emit(event, data);
  }
}

