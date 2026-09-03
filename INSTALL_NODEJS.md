# 🔧 Node.js Kurulumu (Mac)

Forwarder Directory çalışması için Node.js gerekiyor!

## 🚀 Hızlı Kurulum

### Yöntem 1: Homebrew ile (Önerilen)
```bash
# Homebrew yüklü değilse önce onu yükle
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Node.js yükle
brew install node

# Kontrol et
node --version
npm --version
```

### Yöntem 2: Resmi Installer
1. https://nodejs.org/ adresine git
2. LTS versiyonunu indir (.pkg dosyası)
3. İndirilen dosyayı çalıştır ve kurulum sihirbazını tamamla
4. Terminal'i yeniden aç
5. Kontrol et:
   ```bash
   node --version
   npm --version
   ```

## ✅ Kurulum Sonrası

Node.js yüklendikten sonra:

```bash
cd /Users/alperenkara/contix-website/contix-platform/frontend
npm install
npm run dev
```

## 🔍 PATH Sorunu Varsa

Eğer `node` komutunu bulamıyorsa:

```bash
# Node.js'in nerede olduğunu bul
which node

# PATH'e ekle (zsh kullanıyorsanız)
echo 'export PATH="/usr/local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

## 📦 Tüm Servisleri Başlat

Node.js kurulduktan sonra:

```bash
cd /Users/alperenkara/contix-website
./start-all.sh
```

Veya manuel olarak 3 terminal açıp:

**Terminal 1:**
```bash
cd /Users/alperenkara/contix-website
python3 -m http.server 8000
```

**Terminal 2:**
```bash
cd /Users/alperenkara/contix-website/contix-platform/backend
npm install
npm run dev
```

**Terminal 3:**
```bash
cd /Users/alperenkara/contix-website/contix-platform/frontend
npm install
npm run dev
```

## 🎯 Sonuç

Node.js kurulduktan sonra:
- ✅ Frontend çalışacak: http://localhost:5173
- ✅ Forwarder Directory çalışacak: http://localhost:5173/forwarders

