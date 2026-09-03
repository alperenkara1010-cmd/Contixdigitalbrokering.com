# 🚀 Contix MVP Development Roadmap

## 📋 Genel Bakış

Bu doküman, Contix'in statik web sitesinden tam fonksiyonlu bir MVP'ye dönüşüm sürecini ve gelecek versiyonların planını içerir.

---

## 🎯 MVP (İlk Canlı Pilot) - 6-8 Hafta

### MUST HAVE Özellikler

#### 1. Authentication & Authorization
- [ ] **JWT Authentication** (access + refresh tokens)
- [ ] **Rol tabanlı yetkilendirme**: shipper, forwarder, admin
- [ ] **OAuth entegrasyonu** (Google, LinkedIn - corporate logins)
- [ ] **Kullanıcı kayıt/giriş sayfaları**
- [ ] **Profil yönetimi**

#### 2. Yük İlanı Sistemi
- [ ] **Yük ilanı oluşturma formu** (origin, destination, weight, type)
- [ ] **Yük listeleme** (filtreleme: origin, destination, weight, route)
- [ ] **Yük detay sayfası**
- [ ] **Yük düzenleme/iptal**
- [ ] **API**: `GET/POST /api/shipments`, `GET/PUT /api/shipments/:id`

#### 3. Forwarder Profilleri
- [ ] **Forwarder profil oluşturma** (company, services, capacity, coords)
- [ ] **Forwarder listeleme** (filtreleme, arama)
- [ ] **Forwarder detay sayfası** (rating, certificates, completed shipments)
- [ ] **API**: `GET/POST /api/forwarders`, `GET /api/forwarders/:id`

#### 4. Basit Eşleştirme Sistemi
- [ ] **Eşleştirme algoritması** (mesafe + kapasite bazlı)
- [ ] **"Öneri" butonu** (ranked forwarders listesi)
- [ ] **Eşleştirme sonuçları** (score, reason)
- [ ] **API**: `POST /api/match {shipmentId}`

#### 5. Teklif Sistemi
- [ ] **Teklif gönderme** (forwarder'dan shipper'a)
- [ ] **Teklif listeleme** (shipment bazlı)
- [ ] **Teklif kabul/reddetme**
- [ ] **Teklif durumları** (pending, accepted, rejected)
- [ ] **API**: `POST /api/offers`, `GET /api/offers?shipmentId=`, `POST /api/offers/:id/accept`

#### 6. Anlık Mesajlaşma
- [ ] **Socket.IO entegrasyonu** (real-time chat)
- [ ] **Conversation yönetimi**
- [ ] **Mesaj gönderme/alma**
- [ ] **Chat panel component** (sidebar)
- [ ] **Fallback**: REST API (`POST/GET /api/messages`)

#### 7. Harita Entegrasyonu
- [ ] **React-Leaflet entegrasyonu** (mevcut Leaflet kodunu dönüştür)
- [ ] **Yük marker'ları** (shipment locations)
- [ ] **Forwarder marker'ları** (forwarder locations)
- [ ] **Basit rota çizgisi** (origin → destination)
- [ ] **Harita filtreleme** (shipment type, status)

#### 8. Ödeme Altyapısı (Temel)
- [ ] **Payment intent oluşturma** (Iyzico / Stripe)
- [ ] **Webhook handler**
- [ ] **Deposit sistemi** (MVP için basit)
- [ ] **API**: `POST /api/payments/create-intent`, `POST /api/payments/webhook`

---

## 🏗️ Teknoloji Stack

### Frontend
- **React 18+** (TypeScript tercih edilir)
- **Vite** (build tool, hızlı dev server)
- **React-Leaflet** (harita)
- **Socket.IO Client** (real-time)
- **React Router** (routing)
- **Axios** (API calls)
- **Zustand / Redux Toolkit** (state management)
- **React Hook Form** (form handling)
- **Tailwind CSS** (styling - mevcut CSS'i migrate edilebilir)

### Backend
- **Node.js 18+**
- **Express.js** veya **NestJS** (daha yapılandırılmış)
- **Socket.IO** (real-time)
- **PostgreSQL** (ana veritabanı)
- **Redis** (cache, rate limiting, presence)
- **TypeORM / Prisma** (ORM)
- **JWT** (authentication)
- **Bcrypt** (password hashing)

### Storage & Services
- **S3-compatible** (minio local / AWS S3 production)
- **Iyzico** (Türkiye ödemeler)
- **Stripe** (global ödemeler)
- **OpenAI API** (AI features için - v2'de aktif)

### Deployment
- **Docker** (containerization)
- **Kubernetes** veya **Docker Compose** (MVP için)
- **Frontend**: Vercel / Netlify / Render
- **Backend**: Railway / Render / AWS ECS
- **Database**: AWS RDS / Supabase / Neon

---

## 📊 Veritabanı Şeması (PostgreSQL)

### Users
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('shipper', 'forwarder', 'admin')),
    phone VARCHAR(50),
    company VARCHAR(255),
    rating DECIMAL(3,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Forwarders
```sql
CREATE TABLE forwarders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    lat DECIMAL(10, 8),
    lng DECIMAL(11, 8),
    services JSONB,
    capacity_ton INTEGER,
    certificates JSONB,
    rating DECIMAL(3,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Shipments
```sql
CREATE TABLE shipments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shipper_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    origin VARCHAR(255) NOT NULL,
    origin_lat DECIMAL(10, 8),
    origin_lng DECIMAL(11, 8),
    destination VARCHAR(255) NOT NULL,
    dest_lat DECIMAL(10, 8),
    dest_lng DECIMAL(11, 8),
    weight DECIMAL(10, 2),
    unit VARCHAR(50) DEFAULT 'ton',
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'matched', 'in_transit', 'completed', 'cancelled')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Offers
```sql
CREATE TABLE offers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shipment_id UUID REFERENCES shipments(id) ON DELETE CASCADE,
    forwarder_id UUID REFERENCES forwarders(id) ON DELETE CASCADE,
    price DECIMAL(12, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'TRY',
    transit_days INTEGER,
    extras JSONB,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'expired')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Messages & Conversations
```sql
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participants UUID[] NOT NULL,
    last_message_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    from_user UUID REFERENCES users(id) ON DELETE CASCADE,
    to_user UUID REFERENCES users(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    attachments JSONB,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Matches (AI eşleştirme sonuçları)
```sql
CREATE TABLE matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shipment_id UUID REFERENCES shipments(id) ON DELETE CASCADE,
    forwarder_id UUID REFERENCES forwarders(id) ON DELETE CASCADE,
    score DECIMAL(5, 2) NOT NULL,
    reason JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🔌 API Endpoints (MVP)

### Auth
```
POST   /api/auth/register     {role, name, email, password, ...}
POST   /api/auth/login        {email, password} -> {token, refresh}
POST   /api/auth/refresh      {refreshToken} -> {token}
GET    /api/auth/me           Get current user
```

### Shipments
```
GET    /api/shipments         List (filters: origin, destination, weight, status)
POST   /api/shipments         Create
GET    /api/shipments/:id     Get details
PUT    /api/shipments/:id     Update
DELETE /api/shipments/:id     Cancel
```

### Forwarders
```
GET    /api/forwarders        List (filters, search)
POST   /api/forwarders        Create profile
GET    /api/forwarders/:id    Get details
PUT    /api/forwarders/:id    Update profile
```

### Matching & Offers
```
POST   /api/match             {shipmentId} -> ranked forwarders
POST   /api/offers            {shipmentId, forwarderId, price, transitTime, extras}
GET    /api/offers            List (filters: shipmentId, forwarderId, status)
POST   /api/offers/:id/accept Shipper accepts offer
POST   /api/offers/:id/reject Shipper rejects offer
```

### Chat
```
GET    /api/conversations     List user conversations
POST   /api/conversations     Create conversation
GET    /api/messages          List (conversationId)
POST   /api/messages          Send message
Socket /chat                  Real-time messaging namespace
```

### Payments
```
POST   /api/payments/create-intent  {offerId, amount} -> payment intent
POST   /api/payments/webhook        Payment provider webhook
GET    /api/payments/:id            Get payment status
```

### Admin
```
GET    /api/admin/shipments/stats   Analytics
GET    /api/admin/users             User management
GET    /api/admin/forwarders        Forwarder management
```

---

## 📁 Proje Yapısı

```
contix-platform/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── shipments/
│   │   │   ├── forwarders/
│   │   │   ├── chat/
│   │   │   └── map/
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── ShipmentList.tsx
│   │   │   ├── ForwarderMarketplace.tsx
│   │   │   └── Dashboard.tsx
│   │   ├── hooks/
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   ├── socket.ts
│   │   │   └── auth.ts
│   │   ├── store/
│   │   ├── types/
│   │   └── App.tsx
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── server.ts
│   ├── migrations/
│   ├── package.json
│   └── tsconfig.json
│
├── database/
│   ├── migrations/
│   └── seeds/
│
├── docker/
│   ├── docker-compose.yml
│   └── Dockerfile
│
└── docs/
    ├── API.md
    └── DEPLOYMENT.md
```

---

## ⏱️ Zaman Çizelgesi (6-8 Hafta)

### Hafta 1-2: Setup & Foundation
- [ ] Proje yapısı oluşturma
- [ ] Development environment setup (Docker, databases)
- [ ] Authentication sistemi (JWT)
- [ ] User registration/login pages
- [ ] Basic routing

### Hafta 3-4: Core Features
- [ ] Shipment CRUD (create, read, update, delete)
- [ ] Forwarder profiles
- [ ] Basic matching algorithm
- [ ] Offer system
- [ ] Database migrations

### Hafta 5-6: Real-time & Map
- [ ] Socket.IO integration
- [ ] Chat system
- [ ] React-Leaflet integration
- [ ] Map markers & routes
- [ ] API endpoints completion

### Hafta 7-8: Polish & Testing
- [ ] Payment integration (basic)
- [ ] UI/UX improvements
- [ ] Testing (unit, integration)
- [ ] Deployment setup
- [ ] Documentation

---

## 🚀 v2 (Olgunlaştırma) - 2-4 Ay

### AI Features
- [ ] AI Route & Price Estimator (OpenAI + ML)
- [ ] Geçmiş veriler ile fiyat tahmini
- [ ] Route optimization

### Advanced Features
- [ ] Forwarder availability takvimi
- [ ] Detaylı profil: sertifika, rating, completed shipments
- [ ] Ödeme altyapısı tam entegrasyon (escrow)
- [ ] İleri filtreler (fiyat geçmişi, rating, success rate)

---

## 🌐 v3 (Ölçek & Gerçek Veri) - 4-8 Ay

### AIS Integration
- [ ] VesselFinder/MarineTraffic/FleetMon entegrasyonu
- [ ] Port ETA entegrasyonu
- [ ] Port congestion tahmini
- [ ] Otomatik ETA güncellemesi

### Full Workflow
- [ ] Kontrat yönetimi
- [ ] Sigorta entegrasyonu
- [ ] Otomatik doküman attach (Bill of Lading)
- [ ] Raporlama & dashboard (KPIs: MRR, GMV, on-time %)

### Global Features
- [ ] Çoklu para birimi
- [ ] Fatura sistemi
- [ ] Vergi uyumluluğu (KVKK)

---

## 🔄 Migration Stratejisi

### Mevcut Statik Site'den React'e Geçiş

1. **Aşama 1: Paralel Çalışma**
   - Mevcut statik site çalışmaya devam eder
   - React uygulaması yeni klasörde (`/frontend`) geliştirilir
   - API backend ayrı klasörde (`/backend`)

2. **Aşama 2: Component Migration**
   - Mevcut HTML/CSS component'leri React'e dönüştürülür
   - Leaflet harita kodu React-Leaflet'e migrate edilir
   - Stil dosyaları Tailwind CSS veya CSS Modules'e dönüştürülür

3. **Aşama 3: Feature Migration**
   - Demo özellikler gerçek API'lerle değiştirilir
   - Mock data gerçek veritabanı verileriyle değiştirilir

4. **Aşama 4: Deploy**
   - React uygulaması production'a deploy edilir
   - Statik site archive edilir veya redirect yapılır

---

## 📝 Sonraki Adımlar

1. ✅ Bu roadmap'i review et
2. ⬜ Proje yapısını oluştur (`frontend/`, `backend/` klasörleri)
3. ⬜ Package.json dosyalarını oluştur (dependencies)
4. ⬜ Docker setup (PostgreSQL + Redis)
5. ⬜ Authentication sistemini başlat
6. ⬜ İlk React component'leri oluştur

---

**Not**: Bu roadmap yaşayan bir dokümandır ve gelişime göre güncellenmelidir.
