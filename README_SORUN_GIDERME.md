# 🔧 Forwarder Directory - ERR_CONNECTION_REFUSED Çözümü

## ❌ Sorun
`http://localhost:5173/forwarders` açılmıyor, "ERR_CONNECTION_REFUSED" hatası alıyorsunuz.

## ✅ Çözüm

### Adım 1: Node.js Yüklü mü Kontrol Et

```bash
cd /Users/alperenkara/contix-website
./check-nodejs.sh
```

**Eğer Node.js yoksa:**
```bash
# Homebrew ile yükle (en kolay)
brew install node

# Veya resmi siteden: https://nodejs.org/
```

### Adım 2: Dependencies Yükle

```bash
# Frontend dependencies
cd contix-platform/frontend
npm install

# Backend dependencies (opsiyonel ama önerilir)
cd ../backend
npm install
```

### Adım 3: Servisleri Başlat

**Yöntem 1: Otomatik (Önerilen)**
```bash
cd /Users/alperenkara/contix-website
./start-all.sh
```

**Yöntem 2: Manuel (3 Terminal)**

**Terminal 1 - Static Site:**
```bash
cd /Users/alperenkara/contix-website
python3 -m http.server 8000
```

**Terminal 2 - Backend:**
```bash
cd /Users/alperenkara/contix-website/contix-platform/backend
npm run dev
```

**Terminal 3 - Frontend (FORWARDER DIRECTORY):**
```bash
cd /Users/alperenkara/contix-website/contix-platform/frontend
npm run dev
```

### Adım 4: Bekle ve Kontrol Et

Frontend başlaması 10-15 saniye sürebilir. Terminal'de şunu görmelisiniz:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Adım 5: Tarayıcıda Aç

1. **Static Site:** http://localhost:8000
2. **Forwarder Directory:** http://localhost:5173/forwarders

## 🚨 Hala Çalışmıyor mu?

### Kontrol Listesi:
- [ ] Node.js yüklü mü? (`node --version`)
- [ ] npm yüklü mü? (`npm --version`)
- [ ] Frontend dependencies yüklü mü? (`ls contix-platform/frontend/node_modules`)
- [ ] Frontend çalışıyor mu? (`curl http://localhost:5173`)
- [ ] Port 5173 boş mu? (`lsof -i:5173`)

### Port Zaten Kullanılıyor:
```bash
# Process'i durdur
lsof -ti:5173 | xargs kill -9

# Tekrar başlat
cd contix-platform/frontend
npm run dev
```

### npm install Hatası:
```bash
cd contix-platform/frontend
rm -rf node_modules package-lock.json
npm install
```

## 📞 Yardım

Hala sorun varsa terminal çıktılarını paylaşın:
- Frontend terminal çıktısı
- `npm install` çıktısı
- Browser console hataları (F12)

