import { Link } from 'react-router-dom';
import {
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
  FaFacebookF, FaInstagram, FaTelegramPlane, FaYoutube,
} from 'react-icons/fa';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] text-white">
      {/* Main */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-5">
              {/* White version of logo text */}
              <div className="flex flex-col gap-0.5">
                <span className="font-serif text-xl font-bold text-white tracking-wide">SOUTH</span>
                <span className="text-[10px] font-normal text-white/50 tracking-[0.45em] uppercase">HOTEL</span>
              </div>
            </Link>
            <p className="text-white/55 text-sm leading-relaxed mb-6 max-w-[220px]">
              Experience comfort, elegance and exceptional hospitality in every stay.
            </p>
            <div className="flex gap-2">
              {[
                { icon: FaFacebookF, label: 'Facebook' },
                { icon: FaInstagram, label: 'Instagram' },
                { icon: FaTelegramPlane, label: 'Telegram' },
                { icon: FaYoutube, label: 'YouTube' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/8 flex items-center justify-center text-white/50 hover:bg-[#B89B5E] hover:text-white transition-all duration-200"
                >
                  <Icon className="text-xs" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-5 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Our Rooms', path: '/rooms' },
                { label: 'Gallery', path: '/gallery' },
                { label: 'About Us', path: '/about' },
                { label: 'Contact', path: '/contact' },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/55 text-sm hover:text-[#B89B5E] transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-5 tracking-wide">Services</h4>
            <ul className="space-y-3">
              {['Spa & Wellness', 'Restaurant', 'Swimming Pool', 'Fitness Center', 'Room Service', 'Airport Transfer'].map(s => (
                <li key={s}>
                  <span className="text-white/55 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-5 tracking-wide">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#B89B5E] mt-0.5 flex-shrink-0 text-sm" />
                <span className="text-white/55 text-sm leading-relaxed">
                  123 Amir Temur Street,<br />Tashkent, Uzbekistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-[#B89B5E] flex-shrink-0 text-sm" />
                <a href="tel:+998901234567" className="text-white/55 text-sm hover:text-[#B89B5E] transition-colors">
                  +998 90 123 45 67
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-[#B89B5E] flex-shrink-0 text-sm" />
                <a href="mailto:info@southhotel.uz" className="text-white/55 text-sm hover:text-[#B89B5E] transition-colors">
                  info@southhotel.uz
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaClock className="text-[#B89B5E] flex-shrink-0 text-sm" />
                <span className="text-white/55 text-sm">Reception: 24/7</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/8">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-xs">
            © {year} South Hotel. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-white/35 hover:text-white/60 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/35 hover:text-white/60 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
