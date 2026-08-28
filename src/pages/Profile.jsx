import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaUser, FaEnvelope, FaPhone, FaCalendarAlt,
  FaCheckCircle, FaClock, FaTimesCircle, FaBed,
  FaEdit, FaSave, FaTimes, FaSignOutAlt, FaMoon, FaArrowRight,
} from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { useBooking } from '../hooks/useBooking';
import { useLang } from '../hooks/useLang';
import { formatDate } from '../utils/dateUtils';
import { translations as T } from '../i18n/translations';
import Button from '../components/common/Button';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, updateProfile, isAuthenticated } = useAuth();
  const { getUserBookings, cancelBooking } = useBooking();
  const { t } = useLang();

  const [editing,    setEditing]    = useState(false);
  const [editForm,   setEditForm]   = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [editErrors, setEditErrors] = useState({});
  const [saving,     setSaving]     = useState(false);
  const [activeTab,  setActiveTab]  = useState('bookings');

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-md w-full glass rounded-2xl p-8 text-center animate-fade-in-up">
          <h2 className="font-serif text-2xl font-bold text-text-primary mb-3">{t(T.profilePage.loginRequired)}</h2>
          <p className="text-text-secondary text-sm mb-6">{t(T.profilePage.loginMsg)}</p>
          <Link to="/login"><Button>{t(T.nav.login)}</Button></Link>
        </div>
      </main>
    );
  }

  const userBookings    = getUserBookings(user?.id);
  const activeBookings  = userBookings.filter(b => b.status === 'confirmed' || b.status === 'pending');
  const doneBookings    = userBookings.filter(b => b.status === 'completed');

  const statusConfig = {
    confirmed: { label: t(T.profilePage.statusConfirmed), icon: FaCheckCircle, color: 'text-success  bg-success/10'   },
    pending:   { label: t(T.profilePage.statusPending),   icon: FaClock,        color: 'text-warning  bg-warning/10'   },
    cancelled: { label: t(T.profilePage.statusCancelled), icon: FaTimesCircle,  color: 'text-error    bg-error/10'     },
    completed: { label: t(T.profilePage.statusCompleted), icon: FaCheckCircle,  color: 'text-text-muted bg-surface-light'},
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
    if (editErrors[name]) setEditErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSave = async () => {
    if (!editForm.name || editForm.name.trim().length < 2) {
      setEditErrors({ name: 'Ism kamida 2 ta belgi' }); return;
    }
    setSaving(true);
    await updateProfile(editForm);
    setSaving(false);
    setEditing(false);
  };

  const handleCancel = (id) => {
    if (window.confirm(t(T.profilePage.cancelConfirm))) cancelBooking(id);
  };

  const handleLogout = () => { logout(); navigate('/'); };

  const tabBookingsLabel = T.profilePage.tabBookings.uz?.(userBookings.length)
    ? t({ uz: T.profilePage.tabBookings.uz(userBookings.length), ru: T.profilePage.tabBookings.ru(userBookings.length), en: T.profilePage.tabBookings.en(userBookings.length) })
    : `Bronlar (${userBookings.length})`;

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="container-custom max-w-3xl mx-auto">

        {/* Profile card */}
        <div className="glass rounded-2xl p-6 md:p-8 mb-6 animate-fade-in-up">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-accent/15 flex items-center justify-center flex-shrink-0">
                <FaUser className="text-accent text-2xl" />
              </div>
              <div className="min-w-0">
                <h1 className="font-serif text-2xl font-bold text-text-primary truncate">{user?.name}</h1>
                <p className="text-text-muted text-sm">{t(T.profilePage.guest)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {!editing ? (
                <Button variant="secondary" size="sm" icon={FaEdit} onClick={() => setEditing(true)}>
                  {t(T.profilePage.edit)}
                </Button>
              ) : (
                <>
                  <Button size="sm" icon={FaSave} loading={saving} onClick={handleSave}>{t(T.profilePage.save)}</Button>
                  <Button variant="ghost" size="sm" icon={FaTimes} onClick={() => { setEditing(false); setEditErrors({}); }}>
                    {t(T.profilePage.cancel)}
                  </Button>
                </>
              )}
              <button onClick={handleLogout}
                className="p-2.5 rounded-xl text-text-muted hover:text-error hover:bg-error/10 transition-all cursor-pointer"
                title={t(T.profilePage.logout)}>
                <FaSignOutAlt />
              </button>
            </div>
          </div>

          {!editing ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: FaEnvelope,    label: t(T.profilePage.email),       value: user?.email },
                { icon: FaPhone,       label: t(T.profilePage.phone),       value: user?.phone || t(T.profilePage.notEntered) },
                { icon: FaCalendarAlt, label: t(T.profilePage.memberSince), value: user?.createdAt ? formatDate(user.createdAt) : '—' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-border">
                  <Icon className="text-accent mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-text-muted text-xs mb-0.5">{label}</p>
                    <p className="text-text-primary text-sm font-medium truncate">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">{t(T.profilePage.fullName)}</label>
                <input name="name" value={editForm.name} onChange={handleEditChange}
                  className={`w-full bg-surface border rounded-xl px-4 py-3 text-text-primary transition-all focus:border-accent focus:ring-1 focus:ring-accent/30 ${editErrors.name ? 'border-error' : 'border-border'}`} />
                {editErrors.name && <p className="mt-1 text-sm text-error">{editErrors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">{t(T.profilePage.phone)}</label>
                <input name="phone" value={editForm.phone} onChange={handleEditChange}
                  placeholder="+998 90 000 00 00"
                  className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary transition-all focus:border-accent focus:ring-1 focus:ring-accent/30" />
              </div>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: t(T.profilePage.totalBookings),   value: userBookings.length    },
            { label: t(T.profilePage.activeBookings),  value: activeBookings.length  },
            { label: t(T.profilePage.completed),       value: doneBookings.length    },
          ].map(({ label, value }) => (
            <div key={label} className="glass rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-accent">{value}</p>
              <p className="text-text-muted text-xs mt-0.5 leading-tight">{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl bg-surface border border-border mb-6">
          {[
            { id: 'bookings', label: tabBookingsLabel },
            { id: 'info',     label: t(T.profilePage.tabInfo) },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${activeTab === tab.id ? 'bg-accent text-primary-dark' : 'text-text-secondary hover:text-text-primary'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Bookings */}
        {activeTab === 'bookings' && (
          <div className="space-y-4 animate-fade-in">
            {userBookings.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center">
                <FaBed className="text-text-muted text-4xl mx-auto mb-4" />
                <h3 className="font-serif text-xl font-bold text-text-primary mb-2">{t(T.profilePage.noBookings)}</h3>
                <p className="text-text-secondary text-sm mb-6">{t(T.profilePage.noBookingsMsg)}</p>
                <Link to="/rooms">
                  <Button icon={FaArrowRight} iconPosition="right">{t(T.profilePage.seeRooms)}</Button>
                </Link>
              </div>
            ) : (
              userBookings.map(b => {
                const st = statusConfig[b.status] || statusConfig.pending;
                const StIcon = st.icon;
                return (
                  <div key={b.id} className="glass rounded-2xl p-5 border border-border hover:border-accent/20 transition-all">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <img src={b.roomImage} alt={b.roomName}
                        className="w-full sm:w-24 h-32 sm:h-20 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <h3 className="font-semibold text-text-primary truncate">{b.roomName}</h3>
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold flex-shrink-0 ${st.color}`}>
                            <StIcon className="text-[10px]" /> {st.label}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-muted mb-3">
                          <span className="flex items-center gap-1.5">
                            <FaCalendarAlt className="text-accent" />
                            {formatDate(b.checkIn)} — {formatDate(b.checkOut)}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <FaMoon className="text-accent" />
                            {b.nights} {t(T.profilePage.nights)}
                          </span>
                          <span className="font-mono text-text-muted/70">{b.id}</span>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <a
                            href="tel:+998955100005"
                            className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-light transition-colors"
                          >
                            +998 95 510 00 05
                          </a>
                          {(b.status === 'confirmed' || b.status === 'pending') && (
                            <button onClick={() => handleCancel(b.id)}
                              className="text-xs text-error hover:text-error/80 border border-error/30 hover:border-error/60 px-3 py-1.5 rounded-lg transition-all cursor-pointer">
                              {t(T.profilePage.cancelBook)}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Info tab */}
        {activeTab === 'info' && (
          <div className="glass rounded-2xl p-6 animate-fade-in space-y-4">
            {[
              { label: t(T.profilePage.fullName),    value: user?.name  },
              { label: 'Email',                       value: user?.email },
              { label: t(T.profilePage.phone),        value: user?.phone || t(T.profilePage.notEntered) },
              { label: t(T.profilePage.registered),   value: user?.createdAt ? formatDate(user.createdAt) : '—' },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-3 border-b border-border last:border-0">
                <span className="text-text-muted text-sm sm:w-40 flex-shrink-0">{label}</span>
                <span className="text-text-primary font-medium break-all">{value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Profile;
