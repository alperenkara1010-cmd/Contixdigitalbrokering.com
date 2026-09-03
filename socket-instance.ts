import { Server as SocketServer } from 'socket.io';
import { Server as HttpServer } from 'http';

let ioInstance: SocketServer | null = null;

export function setSocketInstance(io: SocketServer) {
  ioInstance = io;
}

export function getSocketInstance(): SocketServer | null {
  return ioInstance;
}

