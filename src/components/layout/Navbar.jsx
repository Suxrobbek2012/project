import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import MobileMenu from './MobileMenu';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/rooms', label: 'Rooms' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const transparent = isHome && !scrolled;

  return (
    <>
      <nav
        className={[
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          transparent
            ? 'bg-transparent py-5'
            : 'bg-white/95 backdrop-blur-md border-b border-[#E8E5DF] shadow-sm py-3',
        ].join(' ')}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-custom flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0" aria-label="South Hotel — home">
            <img
              src="/logo.svg"
              alt="South Hotel"
              className="h-9 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map(link => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={[
                    'relative text-sm font-medium tracking-wide transition-colors duration-200 pb-0.5',
                    transparent
                      ? active ? 'text-white' : 'text-white/80 hover:text-white'
                      : active ? 'text-[#B89B5E]' : 'text-[#4B4B4B] hover:text-[#171717]',
                  ].join(' ')}
                >
                  {link.label}
                  {active && (
                    <span className={`absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full ${transparent ? 'bg-white' : 'bg-[#B89B5E]'}`} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Auth + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className={[
                    'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200',
                    transparent
                      ? 'border-white/30 text-white hover:bg-white/10'
                      : 'border-[#E8E5DF] text-[#4B4B4B] hover:border-[#B89B5E] hover:text-[#171717] bg-white',
                  ].join(' ')}
                >
                  <FaUser className="text-xs text-[#B89B5E]" />
                  <span>{user?.name?.split(' ')[0]}</span>
                </Link>
                <button
                  onClick={logout}
                  title="Sign out"
                  className={[
                    'p-2 rounded-xl transition-all duration-200 cursor-pointer',
                    transparent
                      ? 'text-white/70 hover:text-white hover:bg-white/10'
                      : 'text-[#9A9A9A] hover:text-[#B84A4A] hover:bg-[#B84A4A]/8',
                  ].join(' ')}
                >
                  <FaSignOutAlt className="text-sm" />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={[
                    'text-sm font-medium transition-colors duration-200 px-2',
                    transparent ? 'text-white/80 hover:text-white' : 'text-[#4B4B4B] hover:text-[#171717]',
                  ].join(' ')}
                >
                  Sign In
                </Link>
                <Link
                  to="/rooms"
                  className="inline-flex items-center px-5 py-2.5 text-sm font-semibold rounded-xl bg-[#B89B5E] text-white hover:bg-[#9A8048] transition-colors duration-200 shadow-sm hover:shadow-md whitespace-nowrap"
                >
                  Book Now
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className={[
              'lg:hidden p-2 rounded-xl transition-colors cursor-pointer',
              transparent ? 'text-white hover:bg-white/10' : 'text-[#171717] hover:bg-[#F2F0EB]',
            ].join(' ')}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <FaBars className="text-lg" />
          </button>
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
