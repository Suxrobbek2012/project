import { useState, useEffect, useMemo } from 'react';
import {
  FaCalendarCheck,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaBed,
  FaDoorOpen,
  FaBell,
} from 'react-icons/fa';
import { useAdmin } from '../../hooks/useAdmin';
import StatCard from '../../components/admin/StatCard';

const STATUS_STYLES = {
  pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
  confirmed: 'bg-green-500/10 text-green-400 border-green-500/30',
  cancelled: 'bg-red-500/10 text-red-400 border-red-500/30',
  completed: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
};

const STATUS_LABELS = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
  completed: 'Completed',
};

const getStatusBadge = (status) => {
  const style = STATUS_STYLES[status] || STATUS_STYLES.pending;
  const label = STATUS_LABELS[status] || status;
  return (
    <span
      className={`px-3 py-1 rounded-lg text-xs font-medium border ${style}`}
    >
      {label}
    </span>
  );
};

const Dashboard = () => {
  const { stats, bookings, apiOk } = useAdmin();
  const [latestBookingId, setLatestBookingId] = useState(null);
  const [newReservations, setNewReservations] = useState([]);

  const orderedBookings = useMemo(
    () =>
      [...bookings].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      ),
    [bookings]
  );

  const recentBookings = orderedBookings.slice(0, 5);

  const today = new Date().toISOString().split('T')[0];

  const upcomingCheckIns = useMemo(
    () =>
      bookings
        .filter((b) => b.status === 'confirmed' && b.checkIn >= today)
        .sort((a, b) => new Date(a.checkIn) - new Date(b.checkIn))
        .slice(0, 5),
    [bookings, today]
  );

  const upcomingCheckOuts = useMemo(
    () =>
      bookings
        .filter((b) => b.status === 'confirmed' && b.checkOut >= today)
        .sort((a, b) => new Date(a.checkOut) - new Date(b.checkOut))
        .slice(0, 5),
    [bookings, today]
  );

  // Detect newer pending bookings during polling and notify
  useEffect(() => {
    if (!orderedBookings.length) return;
    const newest = orderedBookings[0];
    if (newest && newest.id !== latestBookingId) {
      setLatestBookingId(newest.id);
      if (newest.status === 'pending') {
        setNewReservations((prev) => [newest, ...prev].slice(0, 5));
      }
    }
  }, [orderedBookings, latestBookingId]);

  const dismissNotification = () => {
    setNewReservations([]);
    setLatestBookingId(null);
  };

  const formatDate = (value) => {
    if (!value) return '—';
    try {
      return new Date(value).toLocaleDateString();
    } catch {
      return String(value);
    }
  };

  const formatGuestCount = (booking) => {
    const adults = Number(booking.adults ?? 1);
    const children = Number(booking.children ?? 0);
    if (children > 0) {
      return `${adults + children} (${adults}V / ${children}C)`;
    }
    return `${adults}`;
  };

  return (
    <div className="space-y-6">
      {/* New reservation notification */}
      {newReservations.length > 0 && (
        <div className="flex items-start gap-4 p-4 rounded-2xl bg-green-500/10 border border-green-500/30 animate-fade-in">
          <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
            <FaBell className="text-xl text-green-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-text-primary mb-1">
              {newReservations.length === 1
                ? 'Yangi bron qilindi'
                : `${newReservations.length} ta yangi bron qilindi`}
            </p>
            <ul className="text-sm text-text-secondary space-y-1">
              {newReservations.map((booking) => (
                <li
                  key={booking.id}
                  className="flex items-center justify-between gap-2"
                >
                  <span>
                    {booking.guestName || 'Guest'} — {booking.roomName}
                  </span>
                  <span className="text-accent font-mono text-xs">
                    {booking.id}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <button
            onClick={dismissNotification}
            className="text-text-muted hover:text-text-primary transition-colors text-xl leading-none"
            title="Bildirni y 닫기"
          >
            ×
          </button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          icon={FaCalendarCheck}
          title="Total Reservations"
          value={stats.totalReservations}
          gradient="from-blue-500/20 to-cyan-500/20"
        />
        <StatCard
          icon={FaClock}
          title="Pending"
          value={stats.pendingReservations}
          gradient="from-yellow-500/20 to-orange-500/20"
        />
        <StatCard
          icon={FaCheckCircle}
          title="Confirmed"
          value={stats.confirmedReservations}
          gradient="from-green-500/20 to-emerald-500/20"
        />
        <StatCard
          icon={FaTimesCircle}
          title="Cancelled"
          value={stats.cancelledReservations}
          gradient="from-red-500/20 to-rose-500/20"
        />
        <StatCard
          icon={FaBed}
          title="Available Rooms"
          value={stats.availableRooms}
          subtitle={`of ${stats.totalRooms || 30} rooms`}
          gradient="from-purple-500/20 to-pink-500/20"
        />
        <StatCard
          icon={FaDoorOpen}
          title="Occupied Rooms"
          value={stats.occupiedRooms}
          gradient="from-indigo-500/20 to-blue-500/20"
        />
      </div>

      {!apiOk && (
        <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/30 text-text-secondary text-sm">
          Admin panel server bilan bog'lanmagan. Ma'lumotlar eskirgan bo'lishi
          mumkin.
        </div>
      )}

      {/* Recent Reservations */}
      <div className="glass rounded-2xl border border-border p-6">
        <h2 className="text-xl font-bold text-text-primary mb-4">
          Recent Reservations
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                  Booking ID
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                  Guest
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                  Room
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                  Check-in
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                  Check-out
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                  Guests
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center py-8 text-text-muted"
                  >
                    No reservations yet
                  </td>
                </tr>
              ) : (
                recentBookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-border/50 hover:bg-surface-light transition-colors"
                  >
                    <td className="py-3 px-4 text-sm font-mono text-accent">
                      {booking.id}
                    </td>
                    <td className="py-3 px-4 text-sm text-text-primary font-medium">
                      {booking.guestName || 'Guest'}
                    </td>
                    <td className="py-3 px-4 text-sm text-text-secondary">
                      {booking.roomName}
                    </td>
                    <td className="py-3 px-4 text-sm text-text-secondary">
                      {formatDate(booking.checkIn)}
                    </td>
                    <td className="py-3 px-4 text-sm text-text-secondary">
                      {formatDate(booking.checkOut)}
                    </td>
                    <td className="py-3 px-4 text-sm text-text-secondary">
                      {formatGuestCount(booking)}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {getStatusBadge(booking.status)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upcoming Check-ins & Check-outs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Check-ins */}
        <div className="glass rounded-2xl border border-border p-6">
          <h2 className="text-lg font-bold text-text-primary mb-4">
            Upcoming Check-ins
          </h2>
          <div className="space-y-3">
            {upcomingCheckIns.length === 0 ? (
              <p className="text-text-muted text-sm text-center py-4">
                No upcoming check-ins
              </p>
            ) : (
              upcomingCheckIns.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-surface-light border border-border/50"
                >
                  <div>
                    <p className="font-medium text-text-primary text-sm">
                      {booking.guestName}
                    </p>
                    <p className="text-xs text-text-muted">
                      {booking.roomName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-accent">
                      {formatDate(booking.checkIn)}
                    </p>
                    <p className="text-xs text-text-muted">
                      {formatGuestCount(booking)} guests
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Upcoming Check-outs */}
        <div className="glass rounded-2xl border border-border p-6">
          <h2 className="text-lg font-bold text-text-primary mb-4">
            Upcoming Check-outs
          </h2>
          <div className="space-y-3">
            {upcomingCheckOuts.length === 0 ? (
              <p className="text-text-muted text-sm text-center py-4">
                No upcoming check-outs
              </p>
            ) : (
              upcomingCheckOuts.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-surface-light border border-border/50"
                >
                  <div>
                    <p className="font-medium text-text-primary text-sm">
                      {booking.guestName}
                    </p>
                    <p className="text-xs text-text-muted">
                      {booking.roomName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-red-400">
                      {formatDate(booking.checkOut)}
                    </p>
                    <p className="text-xs text-text-muted">
                      {formatGuestCount(booking)} guests
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
