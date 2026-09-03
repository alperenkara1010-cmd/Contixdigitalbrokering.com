import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import { setSocketInstance } from './utils/socket-instance';

// Load environment variables
dotenv.config();

// Initialize databases
import { initializeDatabase } from './config/database';
import { connectMongoDB } from './config/mongodb';

const app = express();
const httpServer = createServer(app);
const io = new SocketServer(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

// Set socket instance for utilities
setSocketInstance(io);

const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: process.env.CORS_ORIGIN || process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API Routes
import forwarderRoutes from './routes/forwarder.routes';
import matchingRoutes from './routes/matching.routes';
import bookingRoutes from './routes/booking.routes';
import offerRoutes from './routes/offer.routes';
import bidRoutes from './routes/bid.routes';
import tradeRoutes from './routes/trade.routes';
import tradingMatchRoutes from './routes/trading-match.routes';

app.get('/api', (req, res) => {
  res.json({ 
    message: 'Contix API v1',
    endpoints: {
      auth: '/api/auth',
      shipments: '/api/shipments',
      forwarders: '/api/forwarders',
      match: '/api/match',
      bookings: '/api/bookings',
      offers: '/api/offers',
      bids: '/api/bids',
      trades: '/api/trades',
      tradingMatch: '/api/trading/match',
      messages: '/api/messages',
    }
  });
});

// Register routes
app.use('/api/forwarders', forwarderRoutes);
app.use('/api/match', matchingRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/bids', bidRoutes);
app.use('/api/trades', tradeRoutes);
app.use('/api/trading', tradingMatchRoutes);

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('join-room', (roomId) => {
    socket.join(roomId);
    console.log(`Client ${socket.id} joined room: ${roomId}`);
  });

  socket.on('leave-room', (roomId) => {
    socket.leave(roomId);
    console.log(`Client ${socket.id} left room: ${roomId}`);
  });

  // Trading-specific events
  socket.on('subscribe-route', (route: string) => {
    socket.join(`route:${route}`);
    console.log(`Client ${socket.id} subscribed to route: ${route}`);
  });

  socket.on('unsubscribe-route', (route: string) => {
    socket.leave(`route:${route}`);
    console.log(`Client ${socket.id} unsubscribed from route: ${route}`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Export io for other modules
export { io };

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Initialize databases before starting server
Promise.all([
  initializeDatabase(),
  connectMongoDB(),
]).then(() => {
  // Start server
  httpServer.listen(PORT, () => {
    console.log(`
    🚀 Contix Backend Server running!
    
    Environment: ${process.env.NODE_ENV || 'development'}
    Port: ${PORT}
    Health: http://localhost:${PORT}/health
    API: http://localhost:${PORT}/api
    `);
  });
}).catch((error) => {
  console.error('❌ Failed to start server:', error);
  process.exit(1);
});

export { app, io };
