import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaTimes, FaUser, FaSignOutAlt, FaSignInAlt, FaCalendarCheck } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const MobileMenu = ({ isOpen, onClose, navLinks }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { t } = useLang();
  const location = useLocation();

  const handleLogout = () => { logout(); onClose(); };

  useEffect(() => {
    document.body.classList.toggle('no-scroll', isOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-overlay animate-fade-in lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] z-50 bg-primary border-l border-border
          flex flex-col transform transition-transform duration-300 ease-out lg:hidden
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
          <Link to="/" onClick={onClose}>
            <img src="/logo.svg" alt="South Hotel Tashkent" className="h-9 w-auto" />
          </Link>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl text-text-muted hover:text-accent hover:bg-surface-light transition-all cursor-pointer"
            aria-label={t(T.nav.closeMenu)}
          >
            <FaTimes className="text-lg" />
          </button>
        </div>

        {/* User */}
        {isAuthenticated && (
          <div className="px-5 py-4 border-b border-border flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                <FaUser className="text-accent text-sm" />
              </div>
              <div className="min-w-0">
                <p className="text-text-primary font-medium text-sm truncate">{user?.name}</p>
                <p className="text-text-muted text-xs truncate">{user?.email}</p>
              </div>
            </div>
          </div>
        )}

        {/* Links */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              onClick={onClose}
              className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                location.pathname === link.path
                  ? 'bg-accent/10 text-accent'
                  : 'text-text-secondary hover:bg-surface-light hover:text-text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="px-4 py-4 border-t border-border flex-shrink-0 space-y-2">
          {isAuthenticated ? (
            <>
              <Link to="/profile" onClick={onClose}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm text-text-secondary hover:bg-surface-light transition-all">
                <FaUser className="text-accent flex-shrink-0" />
                {t(T.nav.profile)}
              </Link>
              <Link to="/rooms" onClick={onClose}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-accent-dark via-accent to-accent-light text-primary-dark">
                <FaCalendarCheck className="flex-shrink-0" />
                {t(T.nav.bookNow)}
              </Link>
              <button onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm text-error hover:bg-error/10 transition-all cursor-pointer">
                <FaSignOutAlt className="flex-shrink-0" />
                {t(T.nav.logout)}
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={onClose}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-medium border border-border text-text-primary hover:border-accent/30 transition-all">
                <FaSignInAlt className="flex-shrink-0" />
                {t(T.nav.login)}
              </Link>
              <Link to="/rooms" onClick={onClose}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-accent-dark via-accent to-accent-light text-primary-dark">
                <FaCalendarCheck className="flex-shrink-0" />
                {t(T.nav.bookNow)}
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
