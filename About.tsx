export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              AI Destekli Brokerlik Çözümleri
            </h2>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Contix, geleneksel denizcilik brokerliğini yapay zeka teknolojileri ile birleştirerek, 
                küçük ve orta ölçekli ihracatçılar için erişilebilir, şeffaf ve verimli çözümler sunar. 
                AI entegrasyonu, öneri sistemleri ve otomasyon ile brokerlik süreçlerini dönüştürüyoruz.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                  <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-gray-600">AI Destek</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                  <div className="text-4xl font-bold text-primary mb-2">100+</div>
                  <div className="text-sm text-gray-600">Broker Ağı</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                  <div className="text-4xl font-bold text-primary mb-2">%40</div>
                  <div className="text-sm text-gray-600">Maliyet Tasarrufu</div>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="relative h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center">
                {/* Route Points Animation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 bg-accent rounded-full animate-ping" style={{ top: '20%', left: '30%' }}></div>
                  <div className="w-3 h-3 bg-primary rounded-full animate-ping" style={{ animationDelay: '0.5s', top: '60%', right: '25%' }}></div>
                  <div className="w-3 h-3 bg-accent rounded-full animate-ping" style={{ animationDelay: '1s', bottom: '30%', left: '50%' }}></div>
                  <div className="w-3 h-3 bg-primary rounded-full animate-ping" style={{ animationDelay: '1.5s', top: '40%', right: '40%' }}></div>
                  <div className="w-3 h-3 bg-accent rounded-full animate-ping" style={{ animationDelay: '2s', bottom: '20%', right: '20%' }}></div>
                </div>
                <i className="fas fa-globe text-9xl text-primary opacity-20"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
