import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import MobileMenu from './MobileMenu';

const navLinks = [
  { path: '/', label: 'Bosh sahifa' },
  { path: '/rooms', label: 'Xonalar' },
  { path: '/gallery', label: 'Galereya' },
  { path: '/about', label: 'Biz haqimizda' },
  { path: '/contact', label: 'Aloqa' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  // Determine if current page has a hero (for transparent bg)
  const isHeroPage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navBg = scrolled || !isHeroPage
    ? 'bg-primary/95 backdrop-blur-xl shadow-lg shadow-black/20 py-3'
    : 'bg-transparent py-5';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${navBg}`}
        role="navigation"
        aria-label="Asosiy navigatsiya"
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="Bosh sahifaga qaytish">
            <img
              src="/logo.svg"
              alt="Grand Hotel South"
              className="h-10 transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm font-medium tracking-wide transition-colors duration-300 hover:text-accent ${
                  location.pathname === link.path
                    ? 'text-accent'
                    : 'text-text-secondary'
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Auth & Book Now Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-light border border-border hover:border-accent/30 text-text-primary text-sm transition-all duration-300"
                >
                  <FaUser className="text-accent text-xs" />
                  <span>{user?.name?.split(' ')[0]}</span>
                </Link>
                <button
                  onClick={logout}
                  className="p-2.5 rounded-xl text-text-muted hover:text-error hover:bg-error/10 transition-all duration-300 cursor-pointer"
                  title="Chiqish"
                  aria-label="Hisobdan chiqish"
                >
                  <FaSignOutAlt />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-5 py-2.5 text-sm font-medium text-text-secondary hover:text-accent transition-colors duration-300"
              >
                Kirish
              </Link>
            )}
            <Link
              to="/rooms"
              className="px-6 py-2.5 text-sm font-semibold bg-gradient-to-r from-accent-dark via-accent to-accent-light text-primary-dark rounded-xl hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 active:scale-95 whitespace-nowrap"
            >
              Bron qilish
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2.5 rounded-xl text-text-primary hover:bg-surface-light transition-all cursor-pointer"
            aria-label="Menyu ochish"
          >
            <FaBars className="text-xl" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
};

export default Navbar;
