import { NavLink } from 'react-router-dom';
import { 
  FaTachometerAlt, FaCalendarCheck, FaUsers,
  FaUtensils, FaImages, FaCog, FaSignOutAlt, FaHotel, FaTimes
} from 'react-icons/fa';

const AdminSidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { path: '/admin/dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
    { path: '/admin/reservations', icon: FaCalendarCheck, label: 'Reservations' },
    { path: '/admin/guests', icon: FaUsers, label: 'Guests' },
    { path: '/admin/restaurant', icon: FaUtensils, label: 'Restaurant' },
    { path: '/admin/gallery', icon: FaImages, label: 'Gallery' },
    { path: '/admin/settings', icon: FaCog, label: 'Settings' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-surface border-r border-border z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <FaHotel className="text-accent text-lg" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-text-primary">South Hotel</h2>
              <p className="text-xs text-text-muted">Admin Panel</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden text-text-muted hover:text-text-primary transition-colors"
          >
            <FaTimes />
          </button>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => window.innerWidth < 1024 && onClose()}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${isActive 
                  ? 'bg-accent/10 text-accent border border-accent/30' 
                  : 'text-text-secondary hover:bg-surface-light hover:text-text-primary'
                }
              `}
            >
              <item.icon className="text-lg" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-4 left-4 right-4">
          <NavLink
            to="/admin/logout"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/30"
          >
            <FaSignOutAlt className="text-lg" />
            <span className="font-medium">Logout</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
