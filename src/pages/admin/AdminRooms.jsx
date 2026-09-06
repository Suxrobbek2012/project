import { useState, useEffect, useMemo, useCallback } from 'react';
import { FaBed, FaUsers, FaRulerCombined, FaStar, FaEdit, FaTrash, FaCheck, FaTimes, FaWrench } from 'react-icons/fa';
import { useAdmin } from '../../hooks/useAdmin';

const STATUS_MAP = {
  available: { label: 'Available', color: 'bg-green-500/10 text-green-400 border-green-500/30' },
  occupied: { label: 'Occupied', color: 'bg-red-500/10 text-red-400 border-red-500/30' },
  maintenance: { label: 'Maintenance', color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' },
};

const AdminRooms = () => {
  const { fetchGuests, apiOk } = useAdmin();

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [roomStatus, setRoomStatus] = useState({});
  const [savingStatus, setSavingStatus] = useState(false);
  const [deletingRoom, setDeletingRoom] = useState(null);

  const loadRooms = useCallback(async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/admin/rooms`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('admin_token')}` },
        }
      );
      const data = await res.json();
      if (data.success) {
        setRooms(data.rooms);
        const statusMap = {};
        data.rooms.forEach((room) => {
          statusMap[room._id] =
            room.isAvailable === false
              ? roomStatus[room._id] === 'occupied' || roomStatus[room._id] === 'maintenance'
                ? roomStatus[room._id]
                : 'maintenance'
              : roomStatus[room._id] || 'available';
        });
        setRoomStatus(statusMap);
      }
    } catch (err) {
      console.error('Rooms load error:', err);
    } finally {
      setLoading(false);
    }
  }, [roomStatus]);

  useEffect(() => {
    loadRooms();
  }, [loadRooms]);

  const updateRoomStatus = async (roomId, newStatus) => {
    setSavingStatus(true);
    try {
      const isAvailable = newStatus === 'available';
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/admin/rooms/${roomId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
          },
          body: JSON.stringify({ isAvailable: isAvailable ? 'true' : 'false' }),
        }
      );
      const data = await res.json();
      if (data.success) {
        setRoomStatus((prev) => ({ ...prev, [roomId]: newStatus }));
        setRooms((prev) =>
          prev.map((r) =>
            r._id === roomId ? { ...r, isAvailable: isAvailable } : r
          )
        );
      } else {
        alert(data.message || 'Status o\'zgartirilmadi');
      }
    } catch (err) {
      alert('Status o\'zgartirishda xatolik yuz berdi');
    } finally {
      setSavingStatus(false);
    }
  };

  const confirmDeleteRoom = (room) => {
    if (!confirm(`${room.title?.uz || room.title?.en || 'Xona'} ni o'chirmoqchimisiz?`)) return;
    setDeletingRoom(room._id);
    fetch(
      `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/admin/rooms/${room._id}`,
      {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('admin_token')}` },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setRooms((prev) => prev.filter((r) => r._id !== room._id));
          setRoomStatus((prev) => {
            const next = { ...prev };
            delete next[room._id];
            return next;
          });
        } else {
          alert(data.message || 'Xona o\'chirilmadi');
        }
      })
      .catch(() => alert('Xona o\'chirishda xatolik yuz berdi'))
      .finally(() => setDeletingRoom(null));
  };

  const getStatusForRoom = (room) => {
    if (room._id in roomStatus) return roomStatus[room._id];
    return room.isAvailable === false ? 'maintenance' : 'available';
  };

  const formatPrice = (price) => {
    if (price == null) return '$0';
    return `$${Number(price).toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          Rooms Management
        </h1>
        <p className="text-text-muted">Manage hotel rooms and their availability</p>
      </div>

      {loading ? (
        <div className="text-center py-12 text-text-muted">Yüklenmoqda...</div>
      ) : rooms.length === 0 ? (
        <div className="text-center py-12 text-text-muted">
          Hech qanday xona mavjud emas
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => {
            const status = getStatusForRoom(room);
            const statusInfo = STATUS_MAP[status] || STATUS_MAP.available;
            return (
              <div
                key={room._id}
                className="glass rounded-2xl border border-border overflow-hidden hover:border-accent/30 transition-all"
              >
                {/* Image */}
                <div className="relative h-48 bg-surface-light">
                  {room.images?.[0] ? (
                    <img
                      src={room.images[0]}
                      alt={room.title?.uz || room.title?.en || 'Room'}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-text-muted">
                      <FaBed className="text-3xl opacity-30" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${statusInfo.color}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-text-primary mb-2">
                    {room.title?.uz || room.title?.en || 'Room'}
                  </h3>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-text-muted">
                    <div className="flex items-center gap-2">
                      <FaBed className="text-accent" />
                      <span>{room.beds || '—'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaUsers className="text-accent" />
                      <span>{room.capacity?.adults || 1} adults</span>
                      {room.capacity?.children ? (
                        <>
                          {' '}
                          +{room.capacity.children} children
                        </>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2">
                      <FaRulerCombined className="text-accent" />
                      <span>{room.size || '—'} m²</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaStar className="text-accent" />
                      <span>{room.category || 'standard'}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-text-muted">Price per night</p>
                      <p className="text-xl font-bold text-accent">
                        {formatPrice(room.price)}
                      </p>
                    </div>

                    {/* Status actions */}
                    <div className="flex items-center gap-2">
                      {status === 'available' && (
                        <>
                          <button
                            onClick={() => updateRoomStatus(room._id, 'occupied')}
                            disabled={savingStatus}
                            className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors disabled:opacity-50"
                            title="Occupied qilish"
                          >
                            <FaTimes />
                          </button>
                          <button
                            onClick={() => updateRoomStatus(room._id, 'maintenance')}
                            disabled={savingStatus}
                            className="p-2 rounded-lg bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20 transition-colors disabled:opacity-50"
                            title="Maintenance qilish"
                          >
                            <FaWrench />
                          </button>
                        </>
                      )}
                      {status === 'occupied' && (
                        <button
                          onClick={() => updateRoomStatus(room._id, 'available')}
                          disabled={savingStatus}
                          className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors disabled:opacity-50"
                          title="Bepul qilish"
                        >
                          <FaCheck />
                        </button>
                      )}
                      {status === 'maintenance' && (
                        <button
                          onClick={() => updateRoomStatus(room._id, 'available')}
                          disabled={savingStatus}
                          className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors disabled:opacity-50"
                          title="Bepul qilish"
                        >
                          <FaCheck />
                        </button>
                      )}
                      <button
                        onClick={() => confirmDeleteRoom(room)}
                        disabled={deletingRoom === room._id}
                        className="p-2 rounded-lg bg-surface-light text-text-muted hover:text-red-400 disabled:opacity-50 transition-colors"
                        title="O'chirish"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminRooms;
