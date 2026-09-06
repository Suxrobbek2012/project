import { useState, useMemo, useEffect, useCallback } from 'react';
import {
  FaSearch,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendar,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaEdit,
  FaCheckCircle,
  FaHistory,
} from 'react-icons/fa';
import { useAdmin } from '../../hooks/useAdmin';
import Input from '../../components/common/Input';

const STATUS_COLORS = {
  active: 'bg-green-500/10 text-green-400 border-green-500/30',
  inactive: 'bg-red-500/10 text-red-400 border-red-500/30',
};

const AdminGuests = () => {
  const {
    fetchGuests,
    fetchBookingsPage,
    getGuestBookings,
    guestMeta,
    apiOk,
    guests: guestList,
  } = useAdmin();

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [guestBookings, setGuestBookings] = useState([]);
  const [loadingGuestBookings, setLoadingGuestBookings] = useState(false);
  const [editingGuest, setEditingGuest] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', phone: '' });
  const [saving, setSaving] = useState(false);

  // Load guests with pagination + optional search
  const loadGuests = useCallback(() => {
    fetchGuests({
      page: String(currentPage),
      limit: '20',
      search: searchTerm || undefined,
    });
  }, [currentPage, searchTerm, fetchGuests]);

  useEffect(() => {
    loadGuests();
  }, [loadGuests]);

  const guests = useMemo(
    () =>
      (guestList || []).map((g) => ({
        ...g,
        totalBookings: g.totalBookings ?? 0,
        lastBooking: g.lastBooking ? new Date(g.lastBooking).toISOString() : null,
      })),
    [guestList]
  );

  const filteredGuests = useMemo(() => {
    if (!searchTerm.trim()) return guests;
    const term = searchTerm.toLowerCase();
    return guests.filter(
      (g) =>
        g.name?.toLowerCase().includes(term) ||
        g.email?.toLowerCase().includes(term) ||
        g.phone?.includes(term)
    );
  }, [guests, searchTerm]);

  const totalPages = guestMeta?.pages ?? 1;

  const openGuestDetail = async (guest) => {
    setSelectedGuest(guest);
    setGuestBookings([]);
    setLoadingGuestBookings(true);
    try {
      const history = await getGuestBookings(guest.id);
      setGuestBookings(history);
    } catch {
      setGuestBookings([]);
    } finally {
      setLoadingGuestBookings(false);
    }
  };

  const closeGuestDetail = () => {
    setSelectedGuest(null);
    setGuestBookings([]);
  };

  const startEdit = (guest) => {
    setEditingGuest(guest.id);
    setEditForm({ name: guest.name || '', phone: guest.phone || '' });
  };

  const cancelEdit = () => {
    setEditingGuest(null);
    setEditForm({ name: '', phone: '' });
  };

  const saveGuestChanges = async () => {
    if (!editingGuest || !selectedGuest) return;
    setSaving(true);
    try {
      const data = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/admin/guests/${editingGuest}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
          },
          body: JSON.stringify(editForm),
        }
      ).then((res) => res.json());

      if (data.success) {
        setSelectedGuest((prev) =>
          prev && prev.id === editingGuest
            ? { ...prev, name: data.user.name, phone: data.user.phone }
            : prev
        );
        setSelectedGuest((current) => {
          if (!current || current.id !== editingGuest) return current;
          return {
            ...current,
            name: data.user.name,
            phone: data.user.phone,
          };
        });
        setEditingGuest(null);
      } else {
        alert(data.message || 'Mehmonni yangilashda xatolik yuz berdi');
      }
    } catch (err) {
      alert('Mehmonni yangilashda xatolik yuz berdi');
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (value) => {
    if (!value) return '—';
    try {
      return new Date(value).toLocaleDateString();
    } catch {
      return String(value);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          Guests Management
        </h1>
        <p className="text-text-muted">View and manage hotel guests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass rounded-2xl border border-border p-4">
          <p className="text-sm text-text-muted mb-1">Total Guests</p>
          <p className="text-3xl font-bold text-text-primary">
            {guestMeta?.total ?? 0}
          </p>
        </div>
        <div className="glass rounded-2xl border border-border p-4">
          <p className="text-sm text-text-muted mb-1">Total Bookings</p>
          <p className="text-3xl font-bold text-accent">
            {guestMeta?.total > 0
              ? filteredGuests.reduce((sum, g) => sum + (g.totalBookings || 0), 0)
              : 0}
          </p>
        </div>
        <div className="glass rounded-2xl border border-border p-4">
          <p className="text-sm text-text-muted mb-1">Active Guests</p>
          <p className="text-3xl font-bold text-green-400">
            {filteredGuests.filter((g) => g.isActive !== false).length}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="glass rounded-2xl border border-border p-6">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent/50 transition-colors"
          />
        </div>
        <p className="mt-4 text-sm text-text-muted">
          Showing {filteredGuests.length} of{' '}
          {guestMeta?.total ?? filteredGuests.length} guests
        </p>
      </div>

      {/* Guests Table */}
      <div className="glass rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface-light">
              <tr>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">
                  Guest Name
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">
                  Email
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">
                  Phone
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">
                  Total Bookings
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">
                  Last Booking
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">
                  Registered
                </th>
                <th className="text-center py-4 px-4 text-sm font-medium text-text-muted">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredGuests.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center py-12 text-text-muted"
                  >
                    <FaUser className="mx-auto text-4xl mb-3 opacity-30" />
                    <p className="text-lg mb-2">No guests found</p>
                    <p className="text-sm">Try adjusting your search</p>
                  </td>
                </tr>
              ) : (
                filteredGuests.map((guest) => (
                  <tr
                    key={guest.id}
                    className="border-t border-border hover:bg-surface-light/50 transition-colors cursor-pointer"
                    onClick={() => openGuestDetail(guest)}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                          <FaUser className="text-accent" />
                        </div>
                        <span className="text-sm font-medium text-text-primary">
                          {guest.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <FaEnvelope className="text-xs text-text-muted" />
                        {guest.email}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <FaPhone className="text-xs text-text-muted" />
                        {guest.phone || 'N/A'}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-sm font-medium">
                        {guest.totalBookings}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-text-secondary">
                      {formatDate(guest.lastBooking)}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2 text-sm text-text-muted">
                        <FaCalendar className="text-xs" />
                        {formatDate(guest.createdAt)}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            startEdit(guest);
                          }}
                          className="p-2 rounded-lg bg-surface-light text-text-muted hover:text-accent transition-colors"
                          title="Tahrirlash"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openGuestDetail(guest);
                          }}
                          className="p-2 rounded-lg bg-accent/10 text-accent hover:bg-accent/20 transition-colors"
                          title="History"
                        >
                          <FaHistory />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage <= 1}
              className="px-4 py-2 rounded-lg bg-surface-light text-text-secondary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-surface-lighter transition-colors"
            >
              <FaChevronLeft />
            </button>
            <span className="text-sm font-medium text-text-primary px-3">
              {currentPage}
            </span>
            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              disabled={currentPage >= totalPages}
              className="px-4 py-2 rounded-lg bg-surface-light text-text-secondary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-surface-lighter transition-colors"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      )}

      {/* Guest Detail Drawer */}
      {selectedGuest && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-overlay"
            onClick={closeGuestDetail}
          />
          <div className="relative w-full max-w-md bg-primary h-full overflow-y-auto shadow-2xl animate-slide-in-right">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <FaUser className="text-accent" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-text-primary">
                    {selectedGuest.name}
                  </h2>
                  <p className="text-sm text-text-muted">{selectedGuest.email}</p>
                </div>
              </div>
              <button
                onClick={closeGuestDetail}
                className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-light transition-colors"
              >
                <FaTimes />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Contact info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface-light border border-border">
                  <p className="text-xs text-text-muted mb-1">Phone</p>
                  <p className="text-sm font-medium text-text-primary">
                    {selectedGuest.phone || 'N/A'}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface-light border border-border">
                  <p className="text-xs text-text-muted mb-1">Bookings</p>
                  <p className="text-lg font-bold text-accent">
                    {selectedGuest.totalBookings}
                  </p>
                </div>
              </div>

              {/* Status badge */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-surface-light border border-border">
                <span className="text-sm text-text-muted">Status</span>
                <span
                  className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                    selectedGuest.isActive !== false
                      ? STATUS_COLORS.active
                      : STATUS_COLORS.inactive
                  }`}
                >
                  {selectedGuest.isActive !== false ? 'Active' : 'Inactive'}
                </span>
              </div>

              {/* Booking history */}
              <div>
                <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                  <FaHistory className="text-accent" />
                  Booking History
                </h3>
                {loadingGuestBookings ? (
                  <div className="text-center py-6 text-text-muted">
                    Yüklenmoqda...
                  </div>
                ) : guestBookings.length === 0 ? (
                  <div className="text-center py-6 text-text-muted">
                    No bookings found
                  </div>
                ) : (
                  <div className="space-y-3">
                    {guestBookings.map((booking) => (
                      <div
                        key={booking.id || booking.bookingId}
                        className="p-4 rounded-xl bg-surface-light border border-border"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-mono text-accent">
                            {booking.id}
                          </span>
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium border ${
                              booking.status === 'confirmed'
                                ? 'bg-green-500/10 text-green-400 border-green-500/30'
                                : booking.status === 'pending'
                                ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
                                : booking.status === 'cancelled'
                                ? 'bg-red-500/10 text-red-400 border-red-500/30'
                                : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                            }`}
                          >
                            {booking.status}
                          </span>
                        </div>
                        <p className="text-sm text-text-secondary mb-2">
                          {booking.roomName}
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-xs text-text-muted">
                          <div>Check-in: {formatDate(booking.checkIn)}</div>
                          <div>Check-out: {formatDate(booking.checkOut)}</div>
                          <div>Guests: {booking.adults + (booking.children || 0)}</div>
                          <div>
                            {formatDate(booking.createdAt)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Edit form */}
              {editingGuest === selectedGuest.id && (
                <div className="p-4 rounded-xl bg-surface-light border border-border">
                  <h3 className="text-base font-bold text-text-primary mb-4 flex items-center gap-2">
                    <FaEdit className="text-accent" />
                    Quick Edit
                  </h3>
                  <div className="space-y-3">
                    <Input
                      label="Name"
                      value={editForm.name}
                      onChange={(e) =>
                        setEditForm({ ...editForm, name: e.target.value })
                      }
                      placeholder="Full name"
                    />
                    <Input
                      label="Phone"
                      value={editForm.phone}
                      onChange={(e) =>
                        setEditForm({ ...editForm, phone: e.target.value })
                      }
                      placeholder="+998 90 123 45 67"
                    />
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <button
                      onClick={saveGuestChanges}
                      disabled={saving}
                      className="px-4 py-2 rounded-lg bg-accent text-primary-dark hover:bg-accent-light disabled:opacity-50 transition-colors"
                    >
                      {saving ? 'Saqlash...' : 'Saqlash'}
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="px-4 py-2 rounded-lg bg-surface-light text-text-secondary hover:bg-surface-lighter transition-colors"
                    >
                      Bekor qilish
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGuests;
