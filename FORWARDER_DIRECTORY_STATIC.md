# 🚢 Forwarder Directory - Statik Versiyon

Node.js olmadan çalışan Forwarder Directory hazır!

## ✅ Özellikler

- ✅ **Node.js gerektirmez** - Sadece tarayıcıda çalışır
- ✅ **Leaflet.js harita** - CDN'den yüklenir
- ✅ **Vanilla JavaScript** - React yok, sadece HTML/CSS/JS
- ✅ **API entegrasyonu** - Backend varsa çalışır, yoksa demo veri kullanır
- ✅ **Responsive tasarım** - Mobil uyumlu
- ✅ **AI Eşleştirme** - Backend varsa gerçek, yoksa demo

## 🚀 Kullanım

### Statik Site ile Birlikte

```bash
cd /Users/alperenkara/contix-website
python3 -m http.server 8000
```

Tarayıcıda:
- Ana sayfa: http://localhost:8000
- Forwarder Directory: http://localhost:8000/forwarder-directory.html

### Doğrudan Açma

Dosyayı doğrudan tarayıcıda açabilirsiniz:
- `forwarder-directory.html` dosyasına çift tıklayın

## 🎯 Özellikler

### 1. Forwarder Listesi
- Forwarder kartları
- Servis tag'leri
- Kapasite ve rating bilgisi
- Match skoru (eşleştirme yapıldıysa)

### 2. Filtreleme
- Origin/Destination koordinatları
- Servis tipi
- Min kapasite
- Min rating
- Mesafe yarıçapı

### 3. Harita
- Forwarder marker'ları
- Origin/Destination marker'ları
- Rota çizgisi
- Marker'a tıklayınca profil

### 4. AI Eşleştirme
- "AI ile Eşleştir" butonu
- Backend varsa gerçek API
- Backend yoksa demo eşleştirme

### 5. Profil Modal
- Forwarder detayları
- Match skoru
- İletişim bilgileri
- Teklif iste butonu

### 6. Booking Request
- Form doldurma
- Backend varsa API'ye gönderme
- Backend yoksa demo mesaj

## 🔧 Backend Entegrasyonu

Backend çalışıyorsa (`http://localhost:3000`):
- Gerçek forwarder verileri yüklenir
- Gerçek AI eşleştirme yapılır
- Booking request'ler API'ye gönderilir

Backend çalışmıyorsa:
- Demo forwarder verileri kullanılır
- Basit eşleştirme algoritması çalışır
- Booking request'ler demo modda çalışır

## 📱 Responsive

- Desktop: 2 kolonlu layout (liste + harita)
- Tablet: 2 kolonlu layout
- Mobile: Tek kolonlu layout (liste üstte, harita altta)

## 🎨 Tasarım

- Modern ve temiz arayüz
- Contix renk şeması
- Hover efektleri
- Smooth animasyonlar
- Glassmorphism benzeri kartlar

## 🔄 Güncellemeler

Demo verileri güncellemek için `forwarder-directory.html` dosyasındaki `DEMO_FORWARDERS` array'ini düzenleyin.

API URL'ini değiştirmek için `API_BASE` değişkenini düzenleyin.

---

**Artık Node.js olmadan Forwarder Directory kullanabilirsiniz!** 🎉






