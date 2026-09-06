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
    <footer className="site-footer bg-white border-t-2 border-accent text-primary-dark text-center">
      <div className="container-custom site-footer__inner py-20 lg:py-28">
        <div className="site-footer__grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16 lg:gap-x-20 lg:gap-y-20 items-start">

          {/* Brand */}
          <div className="site-footer__brand flex flex-col items-center">
            <Link to="/" className="inline-block mb-7">
              <img src="/logo.jpg" alt="South Hotel Tashkent" className="h-20 w-auto object-contain" />
            </Link>
            <p className="text-primary-dark/75 text-base leading-8 max-w-sm mb-8 px-3">
              {t(T.footer.about)}
            </p>
            <div className="flex justify-center gap-3">
              {[
                { Icon: FaInstagram,     href: 'https://www.instagram.com/southhotel__tashkent', label: 'Instagram' },
                { Icon: FaTelegramPlane, href: 'https://t.me/SouthHotelTashkent',                label: 'Telegram'  },
                { Icon: FaFacebookF,     href: '#',                                              label: 'Facebook'  },
                { Icon: FaYoutube,       href: '#',                                              label: 'YouTube'   },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-11 h-11 rounded-xl bg-primary-dark/10 flex items-center justify-center text-primary-dark hover:bg-primary-dark hover:text-accent transition-all duration-300">
                  <Icon className="text-base" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="site-footer__column flex flex-col items-center">
            <h4 className="text-primary-dark text-xl font-bold mb-8">{t(T.footer.quickLinks)}</h4>
            <ul className="space-y-5 leading-7">
              {quickLinks.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-primary-dark/75 text-base hover:text-primary-dark hover:underline underline-offset-4 transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="site-footer__column flex flex-col items-center">
            <h4 className="text-primary-dark text-xl font-bold mb-8">{t(T.footer.services)}</h4>
            <ul className="space-y-5 leading-7">
              {services.map(s => (
                <li key={s}>
                  <span className="text-primary-dark/75 text-base">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="site-footer__column site-footer__contact flex flex-col items-center">
            <h4 className="text-primary-dark text-xl font-bold mb-8">{t(T.footer.contact)}</h4>
            <ul className="space-y-6 rounded-2xl border border-primary-dark/10 bg-amber-50/70 p-7 w-full max-w-sm leading-7">
              <li className="grid grid-cols-[20px_minmax(0,1fr)] items-start gap-3 text-left">
                <FaMapMarkerAlt className="text-primary-dark mt-1 flex-shrink-0" />
                <span className="text-primary-dark/75 text-base break-words">{t(T.footer.address)}</span>
              </li>
              <li className="grid grid-cols-[20px_minmax(0,1fr)] items-start gap-3 text-left">
                <FaPhone className="text-primary-dark mt-1 flex-shrink-0" />
                <div className="flex flex-col items-start gap-1 min-w-0">
                  <a href={`tel:${t(T.footer.phone1).replace(/\s/g, '')}`} className="text-primary-dark/75 text-base break-words hover:text-primary-dark transition-colors">
                    {t(T.footer.phone1)}
                  </a>
                  <a href={`tel:${t(T.footer.phone2).replace(/\s/g, '')}`} className="text-primary-dark/75 text-base break-words hover:text-primary-dark transition-colors">
                    {t(T.footer.phone2)}
                  </a>
                </div>
              </li>
              <li className="grid grid-cols-[20px_minmax(0,1fr)] items-center gap-3 text-left">
                <FaEnvelope className="text-primary-dark flex-shrink-0" />
                <a href="mailto:southhotel01@gmail.com" className="text-primary-dark/75 text-base min-w-0 break-all hover:text-primary-dark transition-colors">
                  southhotel01@gmail.com
                </a>
              </li>
              <li className="grid grid-cols-[20px_minmax(0,1fr)] items-center gap-3 text-left">
                <FaClock className="text-primary-dark flex-shrink-0" />
                <span className="text-primary-dark/75 text-base break-words">{t(T.footer.alwaysOpen)}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-dark/15">
        <div className="container-custom py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center">
          <p className="text-primary-dark/65 text-sm leading-6">{t(T.footer.copyright)(year)}</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <a href="#" className="text-primary-dark/65 hover:text-primary-dark transition-colors">{t(T.footer.privacy)}</a>
            <a href="#" className="text-primary-dark/65 hover:text-primary-dark transition-colors">{t(T.footer.terms)}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
