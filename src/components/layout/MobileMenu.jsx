import { Link, useLocation } from 'react-router-dom';
import { FaTimes, FaUser, FaSignOutAlt, FaSignInAlt, FaUserPlus } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';

const MobileMenu = ({ isOpen, onClose, navLinks }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-overlay animate-fade-in lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Menu Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] z-50 bg-primary border-l border-border transform transition-transform duration-300 ease-out lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <img src="/logo.svg" alt="Grand Hotel Saryo" className="h-8" />
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-text-muted hover:text-accent transition-colors cursor-pointer"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        {/* User Info */}
        {isAuthenticated && (
          <div className="p-5 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <FaUser className="text-accent text-sm" />
              </div>
              <div>
                <p className="text-text-primary font-medium text-sm">{user?.name}</p>
                <p className="text-text-muted text-xs">{user?.email}</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav Links */}
        <div className="p-5">
          <nav className="space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={onClose}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? 'bg-accent/10 text-accent'
                    : 'text-text-secondary hover:bg-surface-light hover:text-text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Auth Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-border">
          {isAuthenticated ? (
            <div className="space-y-2">
              <Link
                to="/profile"
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-text-secondary hover:bg-surface-light transition-all"
              >
                <FaUser className="text-accent" />
                Profil
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm text-error hover:bg-error/10 transition-all cursor-pointer"
              >
                <FaSignOutAlt />
                Chiqish
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <Link
                to="/login"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-medium border border-border text-text-primary hover:border-accent/30 transition-all"
              >
                <FaSignInAlt />
                Kirish
              </Link>
              <Link
                to="/register"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-accent-dark via-accent to-accent-light text-primary-dark transition-all"
              >
                <FaUserPlus />
                Ro'yxatdan o'tish
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
