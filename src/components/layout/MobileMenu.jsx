import { Link, useLocation } from 'react-router-dom';
import { FaTimes, FaUser, FaSignOutAlt, FaSignInAlt } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';

const MobileMenu = ({ isOpen, onClose, navLinks }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => { logout(); onClose(); };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-[#171717]/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-[300px] max-w-[88vw] z-50 bg-white border-l border-[#E8E5DF] shadow-xl transform transition-transform duration-300 ease-out lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E5DF]">
          <img src="/logo.svg" alt="South Hotel" className="h-8 w-auto" />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9A9A9A] hover:text-[#171717] hover:bg-[#F2F0EB] transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <FaTimes className="text-base" />
          </button>
        </div>

        {/* User */}
        {isAuthenticated && (
          <div className="px-5 py-4 border-b border-[#E8E5DF] bg-[#F8F7F4]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#B89B5E]/15 flex items-center justify-center flex-shrink-0">
                <FaUser className="text-[#B89B5E] text-xs" />
              </div>
              <div className="min-w-0">
                <p className="text-[#171717] text-sm font-semibold truncate">{user?.name}</p>
                <p className="text-[#9A9A9A] text-xs truncate">{user?.email}</p>
              </div>
            </div>
          </div>
        )}

        {/* Links */}
        <nav className="px-4 py-4">
          {navLinks.map(link => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={onClose}
                className={[
                  'flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 mb-1',
                  active
                    ? 'bg-[#B89B5E]/10 text-[#B89B5E]'
                    : 'text-[#4B4B4B] hover:bg-[#F2F0EB] hover:text-[#171717]',
                ].join(' ')}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Auth */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-5 border-t border-[#E8E5DF] bg-white space-y-2">
          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-[#4B4B4B] hover:bg-[#F2F0EB] transition-all"
              >
                <FaUser className="text-[#B89B5E] text-xs" /> My Profile
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-[#B84A4A] hover:bg-[#B84A4A]/8 transition-all cursor-pointer"
              >
                <FaSignOutAlt className="text-xs" /> Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-medium border border-[#E8E5DF] text-[#171717] hover:border-[#B89B5E] transition-all"
              >
                <FaSignInAlt className="text-xs" /> Sign In
              </Link>
              <Link
                to="/rooms"
                onClick={onClose}
                className="flex items-center justify-center w-full px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#B89B5E] text-white hover:bg-[#9A8048] transition-all"
              >
                Book Now
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
