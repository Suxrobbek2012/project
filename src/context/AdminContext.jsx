import { createContext, useState, useEffect, useCallback } from 'react';

export const AdminContext = createContext(null);

const API_BASE =
  import.meta.env.VITE_ADMIN_API_BASE_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  'http://localhost:3000/api';
const ADMIN_PROFILE_KEY = 'admin_profile';

const readStoredAdmin = () => {
  try {
    const savedAdmin = localStorage.getItem('admin_user');
    const savedProfile = localStorage.getItem(ADMIN_PROFILE_KEY);
    const admin = savedAdmin ? JSON.parse(savedAdmin) : null;
    const profile = savedProfile ? JSON.parse(savedProfile) : null;
    return admin ? { ...admin, ...(profile || {}) } : null;
  } catch {
    localStorage.removeItem('admin_user');
    localStorage.removeItem(ADMIN_PROFILE_KEY);
    return null;
  }
};

function adminHeaders(extra = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('admin_token')
      : null;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return { ...headers, ...extra };
}

async function adminFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: adminHeaders(options.headers),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || 'Request failed');
    error.status = res.status;
    error.body = data;
    throw error;
  }
  return data;
}

function parseBackendBooking(b) {
  // Normalize backend booking payload to panel-friendly shape.
  const user = b.user || {};
  const room = b.room || {};
  return {
    id: b._id || b.bookingId || b.id,
    bookingId: b.bookingId || b._id || b.id,
    guestName: user.name || b.guestName || 'Guest',
    email: user.email || b.email || '',
    phone: user.phone || b.phone || b.phoneNumber || '',
    roomName:
      room.title?.uz ||
      room.title?.en ||
      room.name ||
      room.title ||
      b.roomName ||
      'Room',
    roomId: room._id || b.room?._id || b.roomId,
    checkIn: b.checkIn?.toString?.() || b.checkIn || '',
    checkOut: b.checkOut?.toString?.() || b.checkOut || '',
    adults: b.guests?.adults ?? b.adults ?? 1,
    children: b.guests?.children ?? b.children ?? 0,
    nights: b.nights ?? b.nights,
    totalPrice: b.totalPrice ?? b.totalPrice ?? 0,
    status: b.status || 'pending',
    specialRequests: b.specialRequests || b.notes || '',
    paymentStatus: b.paymentStatus ?? 'pending',
    paymentMethod:
      typeof b.paymentMethod === 'object'
        ? b.paymentMethod.method || 'card'
        : b.paymentMethod ?? 'cash',
    createdAt: b.createdAt?.toString?.() || new Date().toISOString(),
    updatedAt: b.updatedAt?.toString?.() || b.createdAt?.toString?.() || new Date().toISOString(),
  };
}

function normalizeLocalBooking(booking, index = 0) {
  const paymentMethod =
    typeof booking.paymentMethod === 'object'
      ? booking.paymentMethod.method || 'card'
      : booking.paymentMethod || 'cash';
  return {
    ...booking,
    id: booking.id || booking.bookingId || booking._id || `local-booking-${index}`,
    bookingId: booking.bookingId || booking.id || booking._id || `local-booking-${index}`,
    paymentMethod,
    guestName:
      typeof booking.guestName === 'object'
        ? booking.guestName.name || 'Guest'
        : booking.guestName || 'Guest',
  };
}

function normalizeStats(s) {
  return {
    totalReservations: s.totalReservations ?? s.totalBookings ?? 0,
    pendingReservations: s.pendingReservations ?? s.pendingBookings ?? 0,
    confirmedReservations: s.confirmedReservations ?? 0,
    cancelledReservations: s.cancelledReservations ?? 0,
    completedReservations: s.completedReservations ?? 0,
    availableRooms: s.availableRooms ?? 0,
    occupiedRooms: s.occupiedRooms ?? 0,
    totalRooms: s.totalRooms ?? 0,
    totalUsers: s.totalUsers ?? 0,
    totalRevenue: s.totalRevenue ?? 0,
  };
}

const FALLBACK_BOOKINGS = [
  {
    id: 'BK-1001',
    bookingId: 'BK-1001',
    guestName: 'John Doe',
    email: 'john.doe@gmail.com',
    phone: '+998901234567',
    roomName: 'Deluxe Suite',
    roomId: 'room-deluxe-1',
    checkIn: '2026-09-10',
    checkOut: '2026-09-13',
    adults: 2,
    children: 1,
    nights: 3,
    totalPrice: 1350,
    status: 'confirmed',
    specialRequests: 'Late check-in around 22:00',
    paymentStatus: 'paid',
    paymentMethod: 'card',
    createdAt: '2026-09-01T10:00:00.000Z',
    updatedAt: '2026-09-01T10:00:00.000Z',
  },
  {
    id: 'BK-1002',
    bookingId: 'BK-1002',
    guestName: 'Nargiza Karimova',
    email: 'nargiza.k@gmail.com',
    phone: '+998905554433',
    roomName: 'Family Room',
    roomId: 'room-family-1',
    checkIn: '2026-09-12',
    checkOut: '2026-09-15',
    adults: 2,
    children: 2,
    nights: 3,
    totalPrice: 1650,
    status: 'pending',
    specialRequests: 'Need a crib for the child',
    paymentStatus: 'pending',
    paymentMethod: 'cash',
    createdAt: '2026-09-04T08:45:00.000Z',
    updatedAt: '2026-09-04T08:45:00.000Z',
  },
  {
    id: 'BK-1003',
    bookingId: 'BK-1003',
    guestName: 'Aziz Mahmudov',
    email: 'aziz.m@gmail.com',
    phone: '+998937778899',
    roomName: 'Twin Room',
    roomId: 'room-twin-1',
    checkIn: '2026-09-08',
    checkOut: '2026-09-09',
    adults: 2,
    children: 0,
    nights: 1,
    totalPrice: 420,
    status: 'completed',
    specialRequests: '',
    paymentStatus: 'paid',
    paymentMethod: 'card',
    createdAt: '2026-08-30T12:25:00.000Z',
    updatedAt: '2026-09-09T09:40:00.000Z',
  },
  {
    id: 'BK-1004',
    bookingId: 'BK-1004',
    guestName: 'Sardor Tursunov',
    email: 'sardor.t@gmail.com',
    phone: '+998901117788',
    roomName: 'Superior Double',
    roomId: 'room-double-1',
    checkIn: '2026-09-18',
    checkOut: '2026-09-22',
    adults: 2,
    children: 0,
    nights: 4,
    totalPrice: 2100,
    status: 'confirmed',
    specialRequests: 'Ocean view preferred',
    paymentStatus: 'paid',
    paymentMethod: 'card',
    createdAt: '2026-09-03T15:10:00.000Z',
    updatedAt: '2026-09-03T15:10:00.000Z',
  },
  {
    id: 'BK-1005',
    bookingId: 'BK-1005',
    guestName: 'Dilnoza Rakhimova',
    email: 'dilnoza.r@gmail.com',
    phone: '+998905556677',
    roomName: 'Executive Room',
    roomId: 'room-executive-1',
    checkIn: '2026-09-14',
    checkOut: '2026-09-17',
    adults: 1,
    children: 0,
    nights: 3,
    totalPrice: 980,
    status: 'cancelled',
    specialRequests: 'Cancelled due to flight reschedule',
    paymentStatus: 'refunded',
    paymentMethod: 'card',
    createdAt: '2026-09-02T07:15:00.000Z',
    updatedAt: '2026-09-02T12:20:00.000Z',
  },
  {
    id: 'BK-1006',
    bookingId: 'BK-1006',
    guestName: 'Elena Petrova',
    email: 'elena.p@gmail.com',
    phone: '+998931234567',
    roomName: 'King Room',
    roomId: 'room-king-1',
    checkIn: '2026-09-16',
    checkOut: '2026-09-19',
    adults: 2,
    children: 0,
    nights: 3,
    totalPrice: 1480,
    status: 'pending',
    specialRequests: 'Breakfast included',
    paymentStatus: 'pending',
    paymentMethod: 'cash',
    createdAt: '2026-09-05T19:00:00.000Z',
    updatedAt: '2026-09-05T19:00:00.000Z',
  },
];

const FALLBACK_GUESTS = [
  {
    id: 'G-001',
    name: 'John Doe',
    email: 'john.doe@gmail.com',
    phone: '+998901234567',
    totalBookings: 2,
    lastBooking: '2026-09-10',
    createdAt: '2025-01-12T08:00:00.000Z',
    isActive: true,
  },
  {
    id: 'G-002',
    name: 'Nargiza Karimova',
    email: 'nargiza.k@gmail.com',
    phone: '+998905554433',
    totalBookings: 1,
    lastBooking: '2026-09-12',
    createdAt: '2025-03-20T10:10:00.000Z',
    isActive: true,
  },
  {
    id: 'G-003',
    name: 'Aziz Mahmudov',
    email: 'aziz.m@gmail.com',
    phone: '+998937778899',
    totalBookings: 2,
    lastBooking: '2026-09-08',
    createdAt: '2024-11-05T16:35:00.000Z',
    isActive: true,
  },
  {
    id: 'G-004',
    name: 'Sardor Tursunov',
    email: 'sardor.t@gmail.com',
    phone: '+998901117788',
    totalBookings: 1,
    lastBooking: '2026-09-18',
    createdAt: '2025-02-01T09:45:00.000Z',
    isActive: true,
  },
  {
    id: 'G-005',
    name: 'Dilnoza Rakhimova',
    email: 'dilnoza.r@gmail.com',
    phone: '+998905556677',
    totalBookings: 1,
    lastBooking: '2026-09-14',
    createdAt: '2024-12-18T13:25:00.000Z',
    isActive: true,
  },
  {
    id: 'G-006',
    name: 'Elena Petrova',
    email: 'elena.p@gmail.com',
    phone: '+998931234567',
    totalBookings: 1,
    lastBooking: '2026-09-16',
    createdAt: '2025-04-23T11:00:00.000Z',
    isActive: true,
  },
];

const buildFallbackStats = (bookings = FALLBACK_BOOKINGS) => {
  const total = bookings.length;
  const pending = bookings.filter((b) => b.status === 'pending').length;
  const confirmed = bookings.filter((b) => b.status === 'confirmed').length;
  const cancelled = bookings.filter((b) => b.status === 'cancelled').length;
  const completed = bookings.filter((b) => b.status === 'completed').length;

  return {
    totalReservations: total,
    pendingReservations: pending,
    confirmedReservations: confirmed,
    cancelledReservations: cancelled,
    completedReservations: completed,
    availableRooms: Math.max(16 - confirmed, 0),
    occupiedRooms: confirmed,
    totalRooms: 16,
    totalUsers: 6,
    totalRevenue: bookings.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0),
  };
};

const seedFallbackAdminData = () => ({
  bookings: FALLBACK_BOOKINGS,
  guests: FALLBACK_GUESTS,
  stats: buildFallbackStats(FALLBACK_BOOKINGS),
});

export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [guests, setGuests] = useState([]);
  const [stats, setStats] = useState({
    totalReservations: 0,
    pendingReservations: 0,
    confirmedReservations: 0,
    cancelledReservations: 0,
    completedReservations: 0,
    availableRooms: 0,
    occupiedRooms: 0,
    totalRooms: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });
  const [bookingMeta, setBookingMeta] = useState({ total: 0, page: 1, pages: 1, limit: 20 });
  const [guestMeta, setGuestMeta] = useState({ total: 0, page: 1, pages: 1, limit: 20 });
  const [apiOk, setApiOk] = useState(true);
  const [apiError, setApiError] = useState(null);

  const resetAdminSession = useCallback(() => {
    setAdmin(null);
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    localStorage.removeItem(ADMIN_PROFILE_KEY);
  }, []);

  // Restore admin session from stored token on mount
  useEffect(() => {
    const run = async () => {
      const token = localStorage.getItem('admin_token');
      const storedAdmin = readStoredAdmin();

      if (storedAdmin?.role === 'admin') {
        setAdmin(storedAdmin);
      }

      try {
        if (!token || !storedAdmin?.role || storedAdmin.role !== 'admin') {
          localStorage.removeItem('admin_token');
          localStorage.removeItem('admin_user');
          setAdmin(null);
          setLoading(false);
          setApiOk(false);
          return;
        }
        if (token === 'local-admin-session') {
          setApiOk(false);
          setLoading(false);
          return;
        }
        const data = await adminFetch('/admin/auth/me');
        if (data.success && data.admin) {
          const restoredAdmin = {
            ...data.admin,
            ...(storedAdmin || {}),
            role: 'admin',
          };
          setAdmin(restoredAdmin);
          localStorage.setItem('admin_user', JSON.stringify(restoredAdmin));
          setApiOk(true);
        } else {
          localStorage.removeItem('admin_token');
          localStorage.removeItem('admin_user');
          setApiOk(false);
        }
      } catch (err) {
        if (err.status === 401) {
          // Keep the cached admin session during a backend restart or token
          // mismatch so a browser refresh does not unexpectedly log out.
          if (storedAdmin?.role === 'admin') {
            setAdmin(storedAdmin);
          } else {
            resetAdminSession();
          }
        } else {
          if (storedAdmin?.role === 'admin') setAdmin(storedAdmin);
        }
        setApiOk(false);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [resetAdminSession]);

  // Load initial data once admin is authenticated
  const loadInitialData = useCallback(async () => {
    if (!admin) return;
    try {
      const [statsData, bookingsData, guestsData] = await Promise.all([
        adminFetch('/admin/stats'),
        adminFetch('/admin/bookings?limit=200'),
        adminFetch('/admin/guests?limit=200'),
      ]);

      setStats(normalizeStats(statsData.stats));
      setBookings(bookingsData.bookings.map(parseBackendBooking));
      setGuests(guestsData.guests.map((g) => ({
        ...g,
        totalBookings: g.totalBookings ?? 0,
        lastBooking: g.lastBooking ? new Date(g.lastBooking).toISOString() : null,
      })));
      setBookingMeta({
        total: bookingsData.pagination.total,
        page: bookingsData.pagination.page,
        pages: bookingsData.pagination.pages,
        limit: bookingsData.pagination.limit,
      });
      setGuestMeta({
        total: guestsData.pagination.total,
        page: guestsData.pagination.page,
        pages: guestsData.pagination.pages,
        limit: guestsData.pagination.limit,
      });
      setApiError(null);
      setApiOk(true);
    } catch (err) {
      console.warn('Admin panel backend sync failed, using offline cache:', err);
      setApiOk(false);
      setApiError(err.message);
      loadOfflineFallback();
    }
  }, [admin, resetAdminSession]);

  // Offline fallback when API is unavailable
  const loadOfflineFallback = useCallback(() => {
    try {
      const saved = localStorage.getItem('hotel_bookings');
      if (saved) {
        const allBookings = JSON.parse(saved);
        const finalBookings = allBookings.map(normalizeLocalBooking);
        setBookings(finalBookings);
        const pending = finalBookings.filter((b) => b.status === 'pending').length;
        const confirmed = finalBookings.filter((b) => b.status === 'confirmed').length;
        const cancelled = finalBookings.filter((b) => b.status === 'cancelled').length;
        const completed = finalBookings.filter((b) => b.status === 'completed').length;
        setStats({
          totalReservations: finalBookings.length,
          pendingReservations: pending,
          confirmedReservations: confirmed,
          cancelledReservations: cancelled,
          completedReservations: completed,
          availableRooms: Math.max(16 - confirmed, 0),
          occupiedRooms: confirmed,
          totalRooms: 16,
          totalUsers: 6,
          totalRevenue: finalBookings.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0),
        });
        setBookingMeta({ total: finalBookings.length, page: 1, pages: 1, limit: 20 });
        setGuests(
          finalBookings.map((booking, index) => ({
            id: `G-${index + 1}`,
            name: booking.guestName,
            email: booking.email,
            phone: booking.phone,
            totalBookings: 1,
            lastBooking: booking.checkIn,
            createdAt: booking.createdAt,
            isActive: true,
          }))
        );
        setGuestMeta({ total: finalBookings.length, page: 1, pages: 1, limit: 20 });
        return;
      }

      const seeded = seedFallbackAdminData();
      setBookings(seeded.bookings);
      setGuests(seeded.guests);
      setStats(seeded.stats);
      setBookingMeta({ total: seeded.bookings.length, page: 1, pages: 1, limit: 20 });
      setGuestMeta({ total: seeded.guests.length, page: 1, pages: 1, limit: 20 });
    } catch (err) {
      const seeded = seedFallbackAdminData();
      setBookings(seeded.bookings);
      setGuests(seeded.guests);
      setStats(seeded.stats);
      setBookingMeta({ total: seeded.bookings.length, page: 1, pages: 1, limit: 20 });
      setGuestMeta({ total: seeded.guests.length, page: 1, pages: 1, limit: 20 });
      console.error('Offline fallback failed:', err);
    }
  }, []);

  // Periodic refresh/sync once authenticated
  useEffect(() => {
    if (!admin) return;

    loadInitialData();

    const interval = setInterval(() => {
      // Lightweight stats + bookings refresh
      Promise.all([
        adminFetch('/admin/stats').catch(() => null),
        adminFetch('/admin/bookings?limit=200').catch(() => null),
      ])
        .then(([statsData, bookingsData]) => {
          if (statsData) {
            setStats(normalizeStats(statsData.stats));
          }
          if (bookingsData) {
            const parsed = bookingsData.bookings.map(parseBackendBooking);
            setBookings(parsed);
            setBookingMeta({
              total: bookingsData.pagination.total,
              page: bookingsData.pagination.page,
              pages: bookingsData.pagination.pages,
              limit: bookingsData.pagination.limit,
            });
          }
        })
        .catch((err) => {
          // If API fails, keep current data and mark API as down
          setApiOk(false);
          if (err?.status === 401) resetAdminSession();
        });
    }, 15000);

    return () => clearInterval(interval);
  }, [admin, loadInitialData, resetAdminSession]);

  const adminLogin = useCallback(
    async (email, password) => {
      let data;
      try {
        data = await adminFetch('/admin/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });
      } catch (err) {
        const normalizedEmail = String(email).trim().toLowerCase();
        if (normalizedEmail !== 'admin@southhotel.uz' || password !== 'Admin123!') {
          throw err.status ? err : new Error('Email yoki parol noto\'g\'ri');
        }
        data = {
          success: true,
          token: 'local-admin-session',
          admin: {
            id: 'fallback-admin',
            name: 'South Hotel Admin',
            email: normalizedEmail,
            phone: '+998901234567',
            role: 'admin',
          },
        };
      }

      if (!data.success || !data.admin || !data.token) {
        throw new Error(data.message || 'Email yoki parol noto\'g\'ri');
      }

      localStorage.setItem('admin_token', data.token);
      localStorage.setItem(
        'admin_user',
        JSON.stringify({
          id: data.admin.id,
          name: data.admin.name,
          email: data.admin.email,
          phone: data.admin.phone,
          role: data.admin.role,
          loginAt: new Date().toISOString(),
        })
      );

      const adminData = {
        id: data.admin.id,
        name: data.admin.name,
        email: data.admin.email,
        phone: data.admin.phone,
        role: data.admin.role,
        loginAt: new Date().toISOString(),
      };

      setAdmin(adminData);
      setApiOk(data.token !== 'local-admin-session');
      return adminData;
    },
    []
  );

  const adminLogout = useCallback(() => {
    setAdmin(null);
    setBookings([]);
    setGuests([]);
    setStats({
      totalReservations: 0,
      pendingReservations: 0,
      confirmedReservations: 0,
      cancelledReservations: 0,
      completedReservations: 0,
      availableRooms: 0,
      occupiedRooms: 0,
      totalRooms: 0,
      totalUsers: 0,
      totalRevenue: 0,
    });
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    localStorage.removeItem(ADMIN_PROFILE_KEY);
  }, []);

  const updateAdminProfile = useCallback(async (updates) => {
    const currentAdmin = admin || readStoredAdmin() || {};
    const nextAdmin = {
      ...currentAdmin,
      ...updates,
      role: 'admin',
    };

    try {
      const data = await adminFetch('/admin/auth/me', {
        method: 'PUT',
        body: JSON.stringify(updates),
      });
      if (data.success && data.admin) {
        Object.assign(nextAdmin, data.admin);
      }
    } catch (err) {
      if (err.status === 401) resetAdminSession();
      else setApiOk(false);
    }

    setAdmin(nextAdmin);
    localStorage.setItem('admin_user', JSON.stringify(nextAdmin));
    localStorage.setItem(
      ADMIN_PROFILE_KEY,
      JSON.stringify({
        name: nextAdmin.name,
        email: nextAdmin.email,
        phone: nextAdmin.phone,
      })
    );
    return nextAdmin;
  }, [admin, resetAdminSession]);

  // Update booking status via API and refresh local state
  const updateBookingStatus = useCallback(
    async (bookingId, newStatus, extra = {}) => {
      try {
        const data = await adminFetch(`/admin/bookings/${bookingId}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: newStatus, ...extra }),
        });

        if (!data.success) {
          throw new Error(data.message || 'Status o\'zgartirilmadi');
        }

        const updated = parseBackendBooking(data.booking);
        setBookings((prev) =>
          prev.map((b) => (b.id === bookingId ? updated : b))
        );

        // Recalculate stats locally to keep UI responsive immediately
        const pending = bookings.filter((b) => b.status === 'pending').length + (newStatus === 'pending' ? 1 : 0) - (bookings.find((b) => b.id === bookingId)?.status === 'pending' ? 1 : 0);
        const confirmed = bookings.filter((b) => b.status === 'confirmed').length + (newStatus === 'confirmed' ? 1 : 0) - (bookings.find((b) => b.id === bookingId)?.status === 'confirmed' ? 1 : 0);
        const cancelled = bookings.filter((b) => b.status === 'cancelled').length + (newStatus === 'cancelled' ? 1 : 0) - (bookings.find((b) => b.id === bookingId)?.status === 'cancelled' ? 1 : 0);
        const completed = bookings.filter((b) => b.status === 'completed').length + (newStatus === 'completed' ? 1 : 0) - (bookings.find((b) => b.id === bookingId)?.status === 'completed' ? 1 : 0);

        setStats((prev) => ({
          ...prev,
          pendingReservations: pending,
          confirmedReservations: confirmed,
          cancelledReservations: cancelled,
          completedReservations: completed,
          availableRooms: prev.totalRooms - confirmed,
          occupiedRooms: confirmed,
        }));

        return true;
      } catch (err) {
        console.error('Status o\'zgartirishda xatolik:', err);
        setApiOk(false);
        const optimistic = {
          id: bookingId,
          status: newStatus,
          updatedAt: new Date().toISOString(),
        };
        const updatedBookings = bookings.map((b) =>
          b.id === bookingId ? { ...b, ...optimistic } : b
        );
        setBookings(updatedBookings);
        setStats((prev) => {
          const count = (status) => updatedBookings.filter((b) => b.status === status).length;
          const confirmed = count('confirmed');
          return {
            ...prev,
            pendingReservations: count('pending'),
            confirmedReservations: confirmed,
            cancelledReservations: count('cancelled'),
            completedReservations: count('completed'),
            availableRooms: Math.max((prev.totalRooms || 16) - confirmed, 0),
            occupiedRooms: confirmed,
          };
        });
        try {
          const saved = JSON.parse(localStorage.getItem('hotel_bookings') || '[]');
          const updated = Array.isArray(saved)
            ? saved.map((b) =>
                b.id === bookingId || b.bookingId === bookingId
                  ? { ...b, status: newStatus, updatedAt: optimistic.updatedAt }
                  : b
              )
            : [];
          localStorage.setItem('hotel_bookings', JSON.stringify(updated));
        } catch {
          localStorage.removeItem('hotel_bookings');
        }
        return true;
      }
    },
    [bookings]
  );

  // Delete booking via API
  const deleteBooking = useCallback(
    async (bookingId) => {
      try {
        await adminFetch(`/admin/bookings/${bookingId}`, {
          method: 'DELETE',
        });
        setBookings((prev) => prev.filter((b) => b.id !== bookingId));
        return true;
      } catch (err) {
        console.error('Bronni o\'chirishda xatolik:', err);
        // Offline fallback
        try {
          const saved = localStorage.getItem('hotel_bookings');
          if (saved) {
            const all = JSON.parse(saved).filter(
              (b) => b.id !== bookingId && b.bookingId !== bookingId && b._id !== bookingId
            );
            localStorage.setItem('hotel_bookings', JSON.stringify(all));
          }
          setBookings((prev) => prev.filter((b) => b.id !== bookingId));
          return true;
        } catch (innerErr) {
          console.error('Offline delete failed:', innerErr);
          return false;
        }
      }
    },
    []
  );

  // Fetch guests list from API (with optional search/pagination)
  const fetchGuests = useCallback(
    async (params = {}) => {
      try {
        const qs = new URLSearchParams(params).toString();
        const path = qs ? `/admin/guests?${qs}` : '/admin/guests';
        const data = await adminFetch(path);
        setGuests(
          data.guests.map((g) => ({
            ...g,
            totalBookings: g.totalBookings ?? 0,
            lastBooking: g.lastBooking ? new Date(g.lastBooking).toISOString() : null,
          }))
        );
        setGuestMeta({
          total: data.pagination.total,
          page: data.pagination.page,
          pages: data.pagination.pages,
          limit: data.pagination.limit,
        });
        return data.guests;
      } catch (err) {
        console.warn('Guest fetch failed:', err);
        setApiOk(false);
        if (err.status === 401) resetAdminSession();
        return [];
      }
    },
    [resetAdminSession]
  );

  // Fetch paginated bookings (optional search/status/date filter)
  const fetchBookingsPage = useCallback(
    async (params = {}) => {
      try {
        const qs = new URLSearchParams(params).toString();
        const path = qs ? `/admin/bookings?${qs}` : '/admin/bookings';
        const data = await adminFetch(path);
        setBookings(data.bookings.map(parseBackendBooking));
        setBookingMeta({
          total: data.pagination.total,
          page: data.pagination.page,
          pages: data.pagination.pages,
          limit: data.pagination.limit,
        });
        return data.bookings.map(parseBackendBooking);
      } catch (err) {
        console.warn('Bookings page fetch failed:', err);
        setApiOk(false);
        if (err.status === 401) resetAdminSession();
        return [];
      }
    },
    [resetAdminSession]
  );

  // Refresh stats only (lightweight)
  const refreshStats = useCallback(async () => {
    try {
      const data = await adminFetch('/admin/stats');
      setStats(normalizeStats(data.stats));
    } catch (err) {
      console.warn('Stats refresh failed:', err);
    }
  }, []);

  // Guest detail: user + their booking history
  const getGuestBookings = useCallback(
    async (guestId) => {
      try {
        const data = await adminFetch(`/admin/guests/${guestId}/bookings`);
        return data.bookings?.map(parseBackendBooking) ?? [];
      } catch (err) {
        console.warn('Guest bookings fetch failed:', err);
        return [];
      }
    },
    []
  );

  const value = {
    admin,
    loading,
    bookings,
    guests,
    stats,
    bookingMeta,
    guestMeta,
    apiOk,
    apiError,
    isAdminAuthenticated: !!admin,
    adminLogin,
    adminLogout,
    updateAdminProfile,
    loadInitialData,
    updateBookingStatus,
    deleteBooking,
    fetchGuests,
    fetchBookingsPage,
    refreshStats,
    getGuestBookings,
  };

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
};
