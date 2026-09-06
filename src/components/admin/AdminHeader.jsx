import { FaBars, FaBell, FaUserCircle } from 'react-icons/fa';
import { useAdmin } from '../../hooks/useAdmin';

const AdminHeader = ({ onMenuClick }) => {
  const { admin, stats } = useAdmin();

  return (
    <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-6">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-text-muted hover:text-text-primary transition-colors"
        >
          <FaBars className="text-xl" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-text-primary">Admin Dashboard</h1>
          <p className="text-xs text-text-muted">Manage your hotel operations</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button className="w-10 h-10 rounded-xl bg-surface-light hover:bg-accent/10 flex items-center justify-center text-text-muted hover:text-accent transition-all">
            <FaBell className="text-lg" />
          </button>
          {stats.pendingReservations > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
              {stats.pendingReservations}
            </span>
          )}
        </div>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-surface-light">
          <FaUserCircle className="text-2xl text-accent" />
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-text-primary">{admin?.name || 'Admin'}</p>
            <p className="text-xs text-text-muted">{admin?.role || 'Administrator'}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
