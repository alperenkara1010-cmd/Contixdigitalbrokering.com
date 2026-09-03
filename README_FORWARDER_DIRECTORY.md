# 🚢 Forwarder Directory - Hata Çözümleri

## ERR_FILE_NOT_FOUND Hatası

Bu hata genellikle şu nedenlerden kaynaklanır:

### 1. Statik Siteden React App'e Link Sorunu

**Sorun:** Statik HTML sitesinden (`index.html`) React app'e (`/forwarders`) link verildiğinde, statik site bu route'u bulamaz.

**Çözüm:** Link'i tam URL ile verin:

```html
<!-- ÖNCE -->
<a href="/forwarders">Forwarder Directory</a>

<!-- SONRA -->
<a href="http://localhost:5173/forwarders" target="_blank">Forwarder Directory</a>
```

### 2. React App Çalışmıyor

**Kontrol:**
```bash
cd contix-platform/frontend
npm install
npm run dev
```

React app `http://localhost:5173` adresinde çalışmalı.

### 3. Backend API Çalışmıyor

**Kontrol:**
```bash
cd contix-platform/backend
npm install
npm run dev
```

Backend `http://localhost:3000` adresinde çalışmalı.

### 4. Database Bağlantı Sorunu

**Kontrol:**
```bash
# Docker'da database çalışıyor mu?
docker ps | grep postgres

# Eğer çalışmıyorsa:
cd contix-platform/docker
docker-compose up -d
```

## Hızlı Çözüm Adımları

1. **Backend'i başlat:**
   ```bash
   cd contix-platform/backend
   npm run dev
   ```

2. **Frontend'i başlat (yeni terminal):**
   ```bash
   cd contix-platform/frontend
   npm run dev
   ```

3. **Tarayıcıda test et:**
   - Statik site: `http://localhost:8000`
   - React app: `http://localhost:5173/forwarders`

4. **Link'i kontrol et:**
   - Statik site'deki link: `http://localhost:5173/forwarders` (yeni sekmede açılmalı)

## Sorun Devam Ederse

1. Browser console'u kontrol edin (F12)
2. Network tab'ında hangi isteklerin başarısız olduğunu görün
3. Backend ve frontend loglarını kontrol edin

---

**Not:** Statik site ve React app farklı portlarda çalışır:
- Statik site: `http://localhost:8000` (Python HTTP server)
- React app: `http://localhost:5173` (Vite dev server)
