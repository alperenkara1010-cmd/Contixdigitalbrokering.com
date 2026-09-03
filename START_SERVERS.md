# 🚀 Contix Servisleri Başlatma Rehberi

## ❌ ERR_CONNECTION_REFUSED Hatası Çözümü

Bu hata, React Frontend'in çalışmamasından kaynaklanıyor. Aşağıdaki adımları izleyin:

## ⚡ Hızlı Başlatma (Tek Komut)

```bash
cd /Users/alperenkara/contix-website
./start-all.sh
```

Bu script tüm servisleri başlatır:
- ✅ Static Site (port 8000)
- ✅ Backend API (port 3000)  
- ✅ React Frontend (port 5173)

## 📋 Manuel Başlatma (3 Terminal)

### Terminal 1: Static Site
```bash
cd /Users/alperenkara/contix-website
python3 -m http.server 8000
```

### Terminal 2: Backend API
```bash
cd /Users/alperenkara/contix-website/contix-platform/backend
npm install  # İlk kez ise
npm run dev
```

### Terminal 3: React Frontend (FORWARDER DIRECTORY)
```bash
cd /Users/alperenkara/contix-website/contix-platform/frontend
npm install  # İlk kez ise
npm run dev
```

## ✅ Kontrol Et

Tüm servisler başladıktan sonra (yaklaşık 10-15 saniye):

1. **Static Site:** http://localhost:8000
2. **Backend API:** http://localhost:3000/api
3. **React Frontend:** http://localhost:5173
4. **Forwarder Directory:** http://localhost:5173/forwarders

## 🔍 Sorun Giderme

### Frontend başlamıyor
```bash
# Node.js yüklü mü kontrol et
node --version

# Dependencies yüklü mü kontrol et
cd contix-platform/frontend
ls node_modules

# Yoksa yükle
npm install
```

### Port zaten kullanılıyor
```bash
# Port 5173'ü kullanan process'i durdur
lsof -ti:5173 | xargs kill -9

# Tekrar başlat
cd contix-platform/frontend
npm run dev
```

### npm install hatası
```bash
# Node modules'u temizle ve tekrar yükle
cd contix-platform/frontend
rm -rf node_modules package-lock.json
npm install
```

## 🎯 Önemli Notlar

1. **Forwarder Directory çalışması için Frontend'in çalışması şart!**
2. Backend olmadan da çalışır ama API çağrıları başarısız olur
3. Tüm servislerin aynı anda çalışması önerilir

## 🛑 Servisleri Durdurma

```bash
# Tüm servisleri durdur
pkill -f "http.server 8000"
pkill -f "vite"
pkill -f "nodemon"

# Veya PID'leri kaydettiyseniz
cat /tmp/contix-pids.txt | xargs kill
```

