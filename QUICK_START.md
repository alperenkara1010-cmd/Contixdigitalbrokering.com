# 🚀 Contix Website - Hızlı Başlatma

## Statik Site (localhost:8000)

### Yöntem 1: Script ile (Önerilen)
```bash
cd /Users/alperenkara/contix-website
./start-server.sh
```

### Yöntem 2: Python ile
```bash
cd /Users/alperenkara/contix-website
python3 -m http.server 8000
```

### Yöntem 3: npm ile
```bash
cd /Users/alperenkara/contix-website
npm start
```

## Forwarder Directory (localhost:5173)

### Backend'i başlat (Terminal 1)
```bash
cd contix-platform/backend
npm install  # İlk kez çalıştırıyorsanız
npm run dev
```

### Frontend'i başlat (Terminal 2)
```bash
cd contix-platform/frontend
npm install  # İlk kez çalıştırıyorsanız
npm run dev
```

## Tarayıcıda Aç

- **Statik Site:** http://localhost:8000
- **Forwarder Directory:** http://localhost:5173/forwarders

## Sorun Giderme

### Port 8000 zaten kullanılıyor
```bash
# Port'u kullanan process'i bul ve durdur
lsof -ti:8000 | xargs kill -9

# Tekrar başlat
python3 -m http.server 8000
```

### Server başlamıyor
- Python3 yüklü mü kontrol et: `python3 --version`
- Port başka bir uygulama tarafından kullanılıyor olabilir

### ERR_CONNECTION_REFUSED
- Server'ın çalıştığından emin ol
- Firewall ayarlarını kontrol et
- `http://localhost:8000` yerine `http://127.0.0.1:8000` deneyin

