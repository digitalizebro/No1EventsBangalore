import { MapPin, Phone, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/917483344887', '_blank');
  };

  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-[#D4AF37]">
              No 1 Events Bangalore
            </h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              Creating unforgettable events in Bangalore since 2020 with
              professional setup and quality equipment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#D4AF37]">
              Quick Links
            </h4>

            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection('occasions')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Occasions
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#D4AF37]">
              Contact Info
            </h4>

            <ul className="space-y-3">

              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-[#D4AF37]" />
                <span className="text-gray-400">
                  Magadi Main Road – Gollarhatti, Bangalore
                </span>
              </li>

              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0 text-[#D4AF37]" />
                <a
                  href="tel:9724693680"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  9724693680
                </a>
              </li>

              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0 text-[#D4AF37]" />
                <a
                  href="https://wa.me/917483344887"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  7483 344 887 (WhatsApp)
                </a>
              </li>

            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#D4AF37]">
              Follow Us
            </h4>

            <div className="flex gap-4 mb-6">

              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>

              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <button
                onClick={handleWhatsApp}
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
              </button>

            </div>

            <p className="text-gray-500 text-sm">
              Established in 2020
            </p>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500">
            © 2024 No 1 Events Bangalore. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}