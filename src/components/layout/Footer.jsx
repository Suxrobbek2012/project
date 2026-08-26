import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaFacebookF, FaInstagram, FaTelegramPlane, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-primary-dark border-t border-border">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <Link to="/" className="inline-block mb-5">
              <img src="/logo.svg" alt="Grand Hotel Saryo" className="h-10" />
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              Grand Hotel Saryo — hashamatli dam olish va biznes mehmonxonasi. 
              Eng yuqori darajadagi xizmat va qulayliklar bilan xizmat ko'rsatamiz.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebookF, href: '#' },
                { icon: FaInstagram, href: '#' },
                { icon: FaTelegramPlane, href: '#' },
                { icon: FaYoutube, href: '#' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-text-muted hover:bg-accent hover:text-primary-dark transition-all duration-300"
                >
                  <social.icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text-primary font-semibold mb-5">Tezkor Havolalar</h4>
            <ul className="space-y-3">
              {[
                { label: 'Bosh sahifa', path: '/' },
                { label: 'Xonalar', path: '/rooms' },
                { label: 'Galereya', path: '/gallery' },
                { label: 'Biz haqimizda', path: '/about' },
                { label: 'Aloqa', path: '/contact' },
              ].map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-text-secondary text-sm hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-text-primary font-semibold mb-5">Xizmatlar</h4>
            <ul className="space-y-3">
              {['Spa & Wellness', 'Restoran', 'Basseyn', 'Fitness', 'Room Service', 'Transfer'].map(service => (
                <li key={service}>
                  <span className="text-text-secondary text-sm hover:text-accent transition-colors duration-300 cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-text-primary font-semibold mb-5">Aloqa</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-accent mt-1 flex-shrink-0" />
                <span className="text-text-secondary text-sm">
                  Toshkent sh., Amir Temur ko'chasi, 123
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-accent flex-shrink-0" />
                <a href="tel:+998901234567" className="text-text-secondary text-sm hover:text-accent transition-colors">
                  +998 90 123 45 67
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-accent flex-shrink-0" />
                <a href="mailto:info@grandhotelsaryo.uz" className="text-text-secondary text-sm hover:text-accent transition-colors">
                  info@grandhotelsaryo.uz
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaClock className="text-accent flex-shrink-0" />
                <span className="text-text-secondary text-sm">24/7 — Doimo ochiq</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} Grand Hotel Saryo. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-text-muted hover:text-accent transition-colors">Maxfiylik siyosati</a>
            <a href="#" className="text-text-muted hover:text-accent transition-colors">Foydalanish shartlari</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
