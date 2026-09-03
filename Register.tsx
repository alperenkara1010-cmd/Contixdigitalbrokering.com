export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 py-8">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">
          Kayıt Ol
        </h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Ad Soyad</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Adınız Soyadınız"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">E-posta</label>
            <input
              type="email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="ornek@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Rol</label>
            <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="shipper">Yük Sahibi (Shipper)</option>
              <option value="forwarder">Taşıyıcı (Forwarder)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Şifre</label>
            <input
              type="password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-accent text-white py-3 rounded-lg hover:bg-opacity-90 transition font-medium"
          >
            Kayıt Ol
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Zaten hesabınız var mı?{' '}
          <a href="/login" className="text-primary hover:underline">
            Giriş Yap
          </a>
        </p>
      </div>
    </div>
  )
}
