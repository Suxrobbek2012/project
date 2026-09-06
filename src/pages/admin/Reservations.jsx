import { useState, useMemo } from 'react';
import { FaSearch, FaEye, FaCheckCircle, FaTimesCircle, FaTrash, FaFilter } from 'react-icons/fa';
import { useAdmin } from '../../hooks/useAdmin';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';

const Reservations = () => {
  const { bookings, updateBookingStatus, deleteBooking } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Filter and search
  const filteredBookings = useMemo(() => {
    return bookings.filter(booking => {
      const matchesSearch = 
        booking.guestName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.phone?.includes(searchTerm) ||
        booking.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [bookings, searchTerm, statusFilter]);

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
      confirmed: 'bg-green-500/10 text-green-400 border-green-500/30',
      cancelled: 'bg-red-500/10 text-red-400 border-red-500/30',
      completed: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    };
    const labels = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      cancelled: 'Cancelled',
      completed: 'Completed',
    };
    return (
      <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${styles[status] || styles.pending}`}>
        {labels[status] || status}
      </span>
    );
  };

  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState(null);

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
    setShowModal(true);
    setActionError(null);
  };

  const promptStatusChange = (bookingId, newStatus) => {
    const labels = {
      confirmed: 'konfirm qilasiz',
      cancelled: 'bekor qilasiz',
      completed: 'tugatilgan holatga olasiz',
    };
    const msg =
      newStatus === 'completed'
        ? 'Bu bronni tugatilgan holatga oqilmoqda. Davom etmoqchimisiz?'
        : `Bu bronni ${labels[newStatus] || newStatus} qilmoqchimisiz?`;
    if (confirm(msg)) {
      handleStatusChange(bookingId, newStatus);
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    setActionLoading(true);
    setActionError(null);
    try {
      const ok = await updateBookingStatus(bookingId, newStatus);
      if (!ok) {
        setActionError("Backend bilan bog'liq xatolik yuz berdi. Keyinroq qayta urinib ko'ring.");
      }
      setShowModal(false);
    } catch (err) {
      setActionError(err.message || 'Amal bajarilmadi');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (bookingId) => {
    const msg =
      'Bu bronni o\'chirmoqchimisiz? Bu harakatni qayta olish mumkin emas.';
    if (!confirm(msg)) return;
    setActionLoading(true);
    setActionError(null);
    try {
      const ok = await deleteBooking(bookingId);
      if (!ok) {
        setActionError('O\'chirish amalga oshmadi. Keyinroq qayta urinib ko\'ring.');
      }
      setShowModal(false);
    } catch (err) {
      setActionError(err.message || 'O\'chirish amalga oshmadi');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Reservations Management</h1>
        <p className="text-text-muted">Manage all hotel reservations</p>
      </div>

      {/* Search & Filter */}
      <div className="glass rounded-2xl border border-border p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search by guest name, email, phone, or booking ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <FaFilter className="text-text-muted" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 rounded-xl bg-surface border border-border text-text-primary focus:outline-none focus:border-accent/50 transition-colors cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="mt-4 text-sm text-text-muted">
          Showing {filteredBookings.length} of {bookings.length} reservations
        </p>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface-light">
              <tr>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">Booking ID</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">Guest Name</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">Email</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">Phone</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">Room</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">Check-in</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">Check-out</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">Guests</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">Status</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-text-muted">Created</th>
                <th className="text-center py-4 px-4 text-sm font-medium text-text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan="11" className="text-center py-12 text-text-muted">
                    <p className="text-lg mb-2">No reservations found</p>
                    <p className="text-sm">Try adjusting your search or filters</p>
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => (
                  <tr key={booking.id} className="border-t border-border hover:bg-surface-light/50 transition-colors">
                    <td className="py-4 px-4 text-sm font-mono text-accent">{booking.id}</td>
                    <td className="py-4 px-4 text-sm text-text-primary font-medium">{booking.guestName || 'Guest'}</td>
                    <td className="py-4 px-4 text-sm text-text-secondary">{booking.email || 'N/A'}</td>
                    <td className="py-4 px-4 text-sm text-text-secondary">{booking.phone || 'N/A'}</td>
                    <td className="py-4 px-4 text-sm text-text-secondary">{booking.roomName}</td>
                    <td className="py-4 px-4 text-sm text-text-secondary">{new Date(booking.checkIn).toLocaleDateString()}</td>
                    <td className="py-4 px-4 text-sm text-text-secondary">{new Date(booking.checkOut).toLocaleDateString()}</td>
                    <td className="py-4 px-4 text-sm text-text-secondary">{booking.adults + booking.children}</td>
                    <td className="py-4 px-4 text-sm">{getStatusBadge(booking.status)}</td>
                    <td className="py-4 px-4 text-sm text-text-muted">{new Date(booking.createdAt).toLocaleDateString()}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDetails(booking)}
                          className="p-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors"
                          title="Batafsil"
                        >
                          <FaEye />
                        </button>
                        {booking.status === 'pending' && (
                          <button
                            onClick={() => promptStatusChange(booking.id, 'confirmed')}
                            className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"
                            title="Konfirm qilish"
                          >
                            <FaCheckCircle />
                          </button>
                        )}
                        {(booking.status === 'pending' || booking.status === 'confirmed') && (
                          <button
                            onClick={() => promptStatusChange(booking.id, 'cancelled')}
                            className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                            title="Bekor qilish"
                          >
                            <FaTimesCircle />
                          </button>
                        )}
                        {booking.status === 'confirmed' && (
                          <button
                            onClick={() => promptStatusChange(booking.id, 'completed')}
                            className="p-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors"
                            title="Tugatilgan holatga olish"
                          >
                            <FaCheckCircle />
                          </button>
                        )}
                        {booking.status !== 'pending' && (
                          <button
                            onClick={() => handleDelete(booking.id)}
                            className="p-2 rounded-lg bg-surface-light text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors"
                            title="O'chirish"
                          >
                            <FaTrash />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Detail Modal */}
      {showModal && selectedBooking && (
        <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Booking Details">
          <div className="space-y-6">
            {/* Booking Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-text-muted mb-1">Booking ID</p>
                <p className="text-sm font-mono text-accent">{selectedBooking.id}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Status</p>
                {getStatusBadge(selectedBooking.status)}
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Guest Name</p>
                <p className="text-sm font-medium text-text-primary">{selectedBooking.guestName}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Phone</p>
                <p className="text-sm text-text-secondary">{selectedBooking.phone}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Email</p>
                <p className="text-sm text-text-secondary">{selectedBooking.email || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Room</p>
                <p className="text-sm text-text-primary">{selectedBooking.roomName}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Check-in</p>
                <p className="text-sm text-text-secondary">{new Date(selectedBooking.checkIn).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Check-out</p>
                <p className="text-sm text-text-secondary">{new Date(selectedBooking.checkOut).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Nights</p>
                <p className="text-sm text-text-secondary">{selectedBooking.nights}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Guests</p>
                <p className="text-sm text-text-secondary">{selectedBooking.adults} adults, {selectedBooking.children} children</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Total Price</p>
                <p className="text-sm font-bold text-accent">${selectedBooking.totalPrice}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">Created At</p>
                <p className="text-sm text-text-muted">{new Date(selectedBooking.createdAt).toLocaleString()}</p>
              </div>
            </div>

            {/* Special Requests */}
            {selectedBooking.specialRequests && (
              <div>
                <p className="text-xs text-text-muted mb-2">Special Requests</p>
                <p className="text-sm text-text-secondary p-3 rounded-lg bg-surface-light border border-border">
                  {selectedBooking.specialRequests}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
              {selectedBooking.status === 'pending' && (
                <Button
                  variant="primary"
                  icon={FaCheckCircle}
                  onClick={() => promptStatusChange(selectedBooking.id, 'confirmed')}
                  loading={actionLoading}
                  disabled={actionLoading}
                >
                  Konfirm qilish
                </Button>
              )}
              {(selectedBooking.status === 'pending' || selectedBooking.status === 'confirmed') && (
                <Button
                  variant="outline"
                  icon={FaTimesCircle}
                  onClick={() => promptStatusChange(selectedBooking.id, 'cancelled')}
                  loading={actionLoading}
                  disabled={actionLoading}
                >
                  Bekor qilish
                </Button>
              )}
              {selectedBooking.status === 'confirmed' && (
                <Button
                  variant="outline"
                  icon={FaCheckCircle}
                  onClick={() => promptStatusChange(selectedBooking.id, 'completed')}
                  loading={actionLoading}
                  disabled={actionLoading}
                >
                  Tugatilgan holatga olish
                </Button>
              )}
              {selectedBooking.status !== 'pending' && (
                <Button
                  variant="danger"
                  icon={FaTrash}
                  onClick={() => handleDelete(selectedBooking.id)}
                  loading={actionLoading}
                  disabled={actionLoading}
                >
                  O'chirish
                </Button>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Reservations;
