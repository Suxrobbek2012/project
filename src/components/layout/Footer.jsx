import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaFacebookF, FaInstagram, FaTelegramPlane, FaYoutube } from 'react-icons/fa';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const Footer = () => {
  const { t } = useLang();
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: t(T.nav.home),    path: '/'        },
    { label: t(T.nav.rooms),   path: '/rooms'   },
    { label: t(T.nav.gallery), path: '/gallery' },
    { label: t(T.nav.about),   path: '/about'   },
    { label: t(T.nav.contact), path: '/contact' },
  ];

  const services = [
    'Spa & Wellness', 'Restoran', 'Basseyn',
    'Fitness', 'Room Service', 'Transfer',
  ];

  return (
    <footer className="bg-primary-dark border-t border-border">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-5">
              <img src="/logo.svg" alt="South Hotel Tashkent" className="h-10 w-auto" />
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              {t(T.footer.about)}
            </p>
            <div className="flex gap-3">
              {[
                { Icon: FaInstagram,     href: 'https://www.instagram.com/southhotel__tashkent', label: 'Instagram' },
                { Icon: FaTelegramPlane, href: 'https://t.me/SouthHotelTashkent',                label: 'Telegram'  },
                { Icon: FaFacebookF,     href: '#',                                              label: 'Facebook'  },
                { Icon: FaYoutube,       href: '#',                                              label: 'YouTube'   },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-text-muted hover:bg-accent hover:text-primary-dark transition-all duration-300">
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text-primary font-semibold mb-5">{t(T.footer.quickLinks)}</h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-text-secondary text-sm hover:text-accent transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-text-primary font-semibold mb-5">{t(T.footer.services)}</h4>
            <ul className="space-y-3">
              {services.map(s => (
                <li key={s}>
                  <span className="text-text-secondary text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-text-primary font-semibold mb-5">{t(T.footer.contact)}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-accent mt-1 flex-shrink-0" />
                <span className="text-text-secondary text-sm">{t(T.footer.address)}</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-accent flex-shrink-0" />
                <a href="tel:+998955100005" className="text-text-secondary text-sm hover:text-accent transition-colors">
                  +998 95 510 00 05
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-accent flex-shrink-0" />
                <a href="mailto:southhotel01@gmail.com" className="text-text-secondary text-sm hover:text-accent transition-colors break-all">
                  southhotel01@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaClock className="text-accent flex-shrink-0" />
                <span className="text-text-secondary text-sm">{t(T.footer.alwaysOpen)}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">{t(T.footer.copyright)(year)}</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-text-muted hover:text-accent transition-colors">{t(T.footer.privacy)}</a>
            <a href="#" className="text-text-muted hover:text-accent transition-colors">{t(T.footer.terms)}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
