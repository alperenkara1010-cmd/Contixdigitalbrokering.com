export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-blue-100 to-cyan-50">
      {/* Wave Animation Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-blue-200 to-transparent opacity-30 animate-pulse"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl text-blue-200 animate-bounce" style={{ animationDuration: '3s' }}>
          <i className="fas fa-ship"></i>
        </div>
        <div className="absolute top-40 right-20 text-5xl text-blue-200 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
          <i className="fas fa-anchor"></i>
        </div>
        <div className="absolute bottom-40 left-1/4 text-4xl text-blue-200 animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}>
          <i className="fas fa-compass"></i>
        </div>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Hero Text */}
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-800">
              <span className="text-accent">Contix</span> — AI ile Dijital Brokerlik
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Dijital yük brokerliği ve AI destekli kargo yönetimi ile ihracatınızı bir üst seviyeye taşıyın
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#contact"
                className="px-8 py-4 bg-accent text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-2"
              >
                <i className="fas fa-rocket"></i>
                <span>Erken Erişim Al</span>
              </a>
              <a
                href="#features"
                className="px-8 py-4 bg-transparent border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary hover:text-white transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-2"
              >
                <i className="fas fa-play"></i>
                <span>Nasıl Çalışır?</span>
              </a>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="mt-16 animate-float">
            <div className="inline-block text-9xl text-primary opacity-20">
              <i className="fas fa-ship"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="fas fa-chevron-down text-2xl text-gray-400"></i>
      </div>
    </section>
  );
}
