import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUser, FaEnvelope, FaPhone, FaCalendarAlt, FaCheckCircle,
  FaClock, FaTimesCircle, FaBed, FaEdit, FaSave, FaTimes,
} from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { useBooking } from '../hooks/useBooking';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import { formatPrice } from '../utils/formatPrice';
import { formatDate } from '../utils/dateUtils';

const statusConfig = {
  confirmed: { label: 'Tasdiqlangan', icon: FaCheckCircle, color: 'text-success bg-success/10' },
  pending: { label: 'Kutilmoqda', icon: FaClock, color: 'text-warning bg-warning/10' },
  cancelled: { label: 'Bekor qilingan', icon: FaTimesCircle, color: 'text-error bg-error/10' },
  completed: { label: 'Yakunlangan', icon: FaCheckCircle, color: 'text-text-muted bg-surface-light' },
};

const Profile = () => {
  const { user, logout, updateProfile } = useAuth();
  const { getUserBookings, cancelBooking } = useBooking();
  const userBookings = getUserBookings(user?.id);

  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await updateProfile(editForm);
    setSaving(false);
    setEditing(false);
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container-custom max-w-4xl mx-auto">

          {/* Profile Card */}
          <div className="glass rounded-2xl p-6 md:p-8 mb-8 animate-fade-in-up">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center">
                  <FaUser className="text-accent text-2xl" />
                </div>
                <div>
                  <h1 className="font-serif text-2xl font-bold text-text-primary">{user?.name}</h1>
                  <p className="text-text-muted text-sm">Mehmon</p>
                </div>
              </div>
              {!editing ? (
                <Button variant="secondary" size="sm" icon={FaEdit} onClick={() => setEditing(true)}>
                  Tahrirlash
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button size="sm" icon={FaSave} loading={saving} onClick={handleSave}>Saqlash</Button>
                  <Button variant="ghost" size="sm" icon={FaTimes} onClick={() => setEditing(false)}>Bekor</Button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-accent flex-shrink-0" />
                <div>
                  <p className="text-text-muted text-xs">Email</p>
                  <p className="text-text-primary text-sm">{user?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-accent flex-shrink-0" />
                <div>
                  <p className="text-text-muted text-xs">Telefon</p>
                  {editing ? (
                    <input
                      value={editForm.phone}
                      onChange={e => setEditForm(p => ({ ...p, phone: e.target.value }))}
                      className="bg-surface border border-border rounded-lg px-2 py-1 text-sm text-text-primary focus:border-accent transition-all"
                    />
                  ) : (
                    <p className="text-text-primary text-sm">{user?.phone || '—'}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FaCalendarAlt className="text-accent flex-shrink-0" />
                <div>
                  <p className="text-text-muted text-xs">A'zo bo'lgan sana</p>
                  <p className="text-text-primary text-sm">
                    {user?.createdAt ? formatDate(user.createdAt) : '—'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bookings */}
          <div className="animate-fade-in-up stagger-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl font-bold text-text-primary">
                Mening <span className="text-gradient-gold">Bronlarim</span>
              </h2>
              <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-sm font-medium">
                {userBookings.length} ta
              </span>
            </div>

            {userBookings.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center">
                <FaBed className="text-4xl text-text-muted mx-auto mb-4" />
                <p className="text-text-primary font-semibold mb-2">Bronlar mavjud emas</p>
                <p className="text-text-secondary text-sm mb-6">Hali birorta xona bronlamadingiz.</p>
                <Link to="/rooms">
                  <Button variant="outline">Xonalarni ko'rish</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {userBookings.map(booking => {
                  const status = statusConfig[booking.status] || statusConfig.confirmed;
                  const StatusIcon = status.icon;
                  return (
                    <div key={booking.id} className="glass rounded-2xl p-5 border border-border hover:border-accent/20 transition-all">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <img
                          src={booking.roomImage}
                          alt={booking.roomName}
                          className="w-full sm:w-24 h-32 sm:h-20 rounded-xl object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                            <h3 className="text-text-primary font-semibold">{booking.roomName}</h3>
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium ${status.color}`}>
                              <StatusIcon className="text-[10px]" />
                              {status.label}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-text-secondary mb-3">
                            <span>{formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}</span>
                            <span>{booking.nights} kecha</span>
                            <span>{booking.adults + booking.children} mehmon</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-accent font-bold">{formatPrice(booking.totalPrice)}</p>
                            <p className="text-text-muted text-xs font-mono">{booking.id}</p>
                          </div>
                        </div>
                      </div>
                      {booking.status === 'confirmed' && (
                        <div className="mt-3 pt-3 border-t border-border text-right">
                          <button
                            onClick={() => cancelBooking(booking.id)}
                            className="text-sm text-error hover:underline cursor-pointer transition-colors"
                          >
                            Bekor qilish
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Profile;
