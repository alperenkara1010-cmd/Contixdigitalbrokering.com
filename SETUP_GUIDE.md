# 🛠️ Contix MVP Setup Guide

Bu rehber, Contix MVP'nin geliştirme ortamında kurulumunu açıklar.

## 📋 Ön Gereksinimler

- Node.js 18+ 
- Docker & Docker Compose
- Git
- Code Editor (VS Code önerilir)

## 🚀 Hızlı Başlangıç

### 1. Proje Yapısını Oluştur

```bash
# Ana klasör yapısı
mkdir -p contix-platform/{frontend,backend,database,docker,docs}
cd contix-platform
```

### 2. Backend Setup

```bash
cd backend
npm init -y

# Temel dependencies
npm install express cors helmet morgan dotenv
npm install socket.io
npm install jsonwebtoken bcryptjs
npm install pg typeorm
npm install redis
npm install iyzico stripe

# Dev dependencies
npm install -D typescript @types/node @types/express ts-node nodemon
npm install -D @types/jsonwebtoken @types/bcryptjs @types/pg
npm install -D eslint prettier

# TypeScript config
npx tsc --init
```

### 3. Frontend Setup

```bash
cd frontend
npm create vite@latest . -- --template react-ts

# Dependencies
npm install
npm install react-router-dom
npm install axios
npm install socket.io-client
npm install react-leaflet leaflet
npm install zustand
npm install react-hook-form @hookform/resolvers zod
npm install tailwindcss postcss autoprefixer

# Tailwind setup
npx tailwindcss init -p
```

### 4. Database Setup (Docker)

`docker/docker-compose.yml`:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: contix
      POSTGRES_USER: contix
      POSTGRES_PASSWORD: contix123
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

Çalıştır:
```bash
cd docker
docker-compose up -d
```

### 5. Environment Variables

`backend/.env`:
```env
NODE_ENV=development
PORT=3000
JWT_SECRET=your-secret-key-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key
DATABASE_URL=postgresql://contix:contix123@localhost:5432/contix
REDIS_URL=redis://localhost:6379
FRONTEND_URL=http://localhost:5173
```

`frontend/.env`:
```env
VITE_API_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000
```

### 6. İlk Çalıştırma

**Backend:**
```bash
cd backend
npm run dev  # nodemon ile watch mode
```

**Frontend:**
```bash
cd frontend
npm run dev  # Vite dev server (port 5173)
```

## 📁 Proje Yapısı Detayları

### Backend Structure

```
backend/
├── src/
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── shipment.controller.ts
│   │   ├── forwarder.controller.ts
│   │   ├── offer.controller.ts
│   │   ├── chat.controller.ts
│   │   └── payment.controller.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── matching.service.ts
│   │   └── ai.service.ts
│   ├── models/
│   │   ├── User.ts
│   │   ├── Shipment.ts
│   │   ├── Forwarder.ts
│   │   └── Offer.ts
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── shipment.routes.ts
│   │   └── index.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── error.middleware.ts
│   ├── utils/
│   │   ├── db.ts
│   │   └── socket.ts
│   └── server.ts
├── migrations/
├── package.json
└── tsconfig.json
```

### Frontend Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Modal.tsx
│   │   ├── shipments/
│   │   │   ├── ShipmentList.tsx
│   │   │   ├── ShipmentCard.tsx
│   │   │   └── NewShipmentForm.tsx
│   │   ├── forwarders/
│   │   │   ├── ForwarderList.tsx
│   │   │   ├── ForwarderCard.tsx
│   │   │   └── ForwarderProfile.tsx
│   │   ├── chat/
│   │   │   ├── ChatPanel.tsx
│   │   │   ├── ConversationList.tsx
│   │   │   └── MessageList.tsx
│   │   └── map/
│   │       ├── MapView.tsx
│   │       ├── ShipmentMarker.tsx
│   │       └── RoutePolyline.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── ShipmentList.tsx
│   │   ├── ForwarderMarketplace.tsx
│   │   └── Dashboard.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useSocket.ts
│   │   └── useShipments.ts
│   ├── services/
│   │   ├── api.ts
│   │   ├── socket.ts
│   │   └── auth.ts
│   ├── store/
│   │   └── authStore.ts
│   ├── types/
│   │   ├── user.ts
│   │   ├── shipment.ts
│   │   └── forwarder.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
└── vite.config.ts
```

## 🔧 Development Scripts

### Backend
```json
{
  "scripts": {
    "dev": "nodemon src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "migrate": "typeorm migration:run",
    "seed": "ts-node src/database/seed.ts"
  }
}
```

### Frontend
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx"
  }
}
```

## 🗄️ Database Migrations

TypeORM migration oluşturma:
```bash
cd backend
npm run typeorm migration:create -- -n InitialSchema
```

Migration çalıştırma:
```bash
npm run migrate
```

## 🧪 Testing

### Backend Testing
```bash
npm install -D jest @types/jest ts-jest supertest
```

### Frontend Testing
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

## 🐳 Docker Production Build

```dockerfile
# backend/Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## 📚 Kaynaklar

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [TypeORM Documentation](https://typeorm.io)
- [Socket.IO Guide](https://socket.io/docs/v4)
- [React-Leaflet](https://react-leaflet.js.org)

---

**Not**: Bu setup guide, MVP development'ın başlangıcı için temel bir rehberdir. Gerçek projeye göre özelleştirilmelidir.
