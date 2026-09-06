import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaUser, FaSignOutAlt, FaGlobe, FaChevronDown } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';
import MobileMenu from './MobileMenu';

const LANGS = [
  { code: 'uz', label: "O'zbekcha", short: 'UZ' },
  { code: 'ru', label: 'Русский',   short: 'RU' },
  { code: 'en', label: 'English',   short: 'EN' },
];

const LangDropdown = ({ lang, setLang }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const current = LANGS.find(l => l.code === lang) || LANGS[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        style={{ color: '#1a1a1a' }}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:text-accent hover:bg-gray-100 transition-all text-sm font-medium cursor-pointer select-none"
        aria-label="Select language"
        aria-expanded={open}
      >
        <FaGlobe className="text-accent text-xs flex-shrink-0" />
        <span className="font-semibold" style={{ color: '#1a1a1a' }}>{current.short}</span>
        <FaChevronDown className={`text-[10px] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-36 bg-white rounded-xl py-1 shadow-xl border border-gray-200 z-50 animate-fade-in">
          {LANGS.map(l => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setOpen(false); }}
              style={{ color: lang === l.code ? '#fdc500' : '#1a1a1a' }}
              className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                lang === l.code
                  ? 'font-semibold bg-accent/10'
                  : 'hover:text-accent hover:bg-gray-100'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { lang, setLang, t } = useLang();
  const location = useLocation();
  const isHeroPage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  // Header oq rangda va har doim ko'rinishi kerak
  const navBg = 'bg-white shadow-md py-3';

  const navLinks = [
    { path: '/',           label: t(T.nav.home)        },
    { path: '/rooms',      label: t(T.nav.reservations)},
    { path: '/about',      label: t(T.nav.about)       },
    { path: '/facilities', label: t(T.nav.facilities)  },
    { path: '/restaurant', label: t(T.nav.restaurant)  },
    { path: '/rooms',      label: t(T.nav.rooms)       },
    { path: '/gallery',    label: t(T.nav.gallery)     },
    { path: '/reviews',    label: t(T.nav.reviews)     },
    { path: '/contact',    label: t(T.nav.contact)     },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${navBg}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-custom flex items-center justify-between gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0" aria-label="South Hotel Tashkent">
            <img
              src="/logo.jpg"
              alt="South Hotel Tashkent"
              className="h-12 w-auto transition-transform duration-300 group-hover:scale-105 object-contain"
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6 flex-1 justify-center">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                style={{ color: location.pathname === link.path ? '#fdc500' : '#1a1a1a' }}
                className={`relative text-sm font-semibold tracking-wide transition-colors duration-300 hover:text-accent whitespace-nowrap`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            <LangDropdown lang={lang} setLang={setLang} />

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/profile"
                  style={{ color: '#1a1a1a' }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 border border-gray-200 hover:border-accent/30 text-sm font-semibold transition-all duration-300 whitespace-nowrap"
                >
                  <FaUser className="text-accent text-xs flex-shrink-0" />
                  <span className="max-w-[90px] truncate">{user?.name?.split(' ')[0]}</span>
                </Link>
                <button
                  onClick={logout}
                  className="p-2.5 rounded-xl text-gray-700 hover:text-error hover:bg-error/10 transition-all cursor-pointer"
                  title={t(T.nav.logout)}
                  aria-label={t(T.nav.logout)}
                >
                  <FaSignOutAlt />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                style={{ color: '#1a1a1a' }}
                className="px-4 py-2.5 text-sm font-semibold hover:text-accent transition-colors whitespace-nowrap"
              >
                {t(T.nav.login)}
              </Link>
            )}

            <Link
              to="/rooms"
              className="px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-accent-dark via-accent to-accent-light text-primary-dark rounded-xl hover:shadow-lg hover:shadow-accent/20 transition-all active:scale-95 whitespace-nowrap"
            >
              {t(T.nav.bookNow)}
            </Link>
          </div>

          {/* Mobile */}
          <div className="lg:hidden flex items-center gap-1">
            <LangDropdown lang={lang} setLang={setLang} />
            <button
              onClick={() => setMobileOpen(true)}
              style={{ color: '#1a1a1a' }}
              className="p-2.5 rounded-xl hover:bg-gray-100 transition-all cursor-pointer"
              aria-label={t(T.nav.openMenu)}
            >
              <FaBars className="text-xl" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
};

export default Navbar;
