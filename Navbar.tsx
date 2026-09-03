import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-primary">
            <i className="fas fa-ship"></i>
            <span>Contix</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-8">
            <li>
              <Link to="/" className="text-gray-700 hover:text-primary transition">
                Ana Sayfa
              </Link>
            </li>
            <li>
              <a href="#about" className="text-gray-700 hover:text-primary transition">
                Hakkımızda
              </a>
            </li>
            <li>
              <a href="#features" className="text-gray-700 hover:text-primary transition">
                Özellikler
              </a>
            </li>
            <li>
              <a href="#interactive-map" className="text-gray-700 hover:text-primary transition">
                Canlı Harita
              </a>
            </li>
            <li>
              <a href="#system-comparison" className="text-gray-700 hover:text-primary transition">
                Karşılaştırma
              </a>
            </li>
            <li>
              <a href="#case-studies" className="text-gray-700 hover:text-primary transition">
                Başarılar
              </a>
            </li>
            <li>
              <a href="#contact" className="text-gray-700 hover:text-primary transition">
                İletişim
              </a>
            </li>
          </ul>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-primary transition">
              <i className="fas fa-moon"></i>
            </button>
            
            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4">
            <ul className="space-y-4">
              <li>
                <Link to="/" className="block text-gray-700 hover:text-primary">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <a href="#about" className="block text-gray-700 hover:text-primary">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#features" className="block text-gray-700 hover:text-primary">
                  Özellikler
                </a>
              </li>
              <li>
                <a href="#interactive-map" className="block text-gray-700 hover:text-primary">
                  Canlı Harita
                </a>
              </li>
              <li>
                <a href="#contact" className="block text-gray-700 hover:text-primary">
                  İletişim
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
