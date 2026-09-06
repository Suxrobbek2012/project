import { createContext, useState, useCallback, useContext, useEffect } from 'react';
import { getToday, getTomorrow, getDaysBetween } from '../utils/dateUtils';
import { AuthContext } from './AuthContext';

export const BookingContext = createContext(null);

const initialBookingState = {
  room: null,
  checkIn: getToday(),
  checkOut: getTomorrow(),
  adults: 1,
  children: 0,
  specialRequests: '',
};

export const BookingProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [booking, setBooking] = useState(initialBookingState);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('hotel_bookings');
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) setBookings(parsed);
      else localStorage.removeItem('hotel_bookings');
    } catch {
      localStorage.removeItem('hotel_bookings');
    }
  }, []);

  const setRoom = useCallback((room) => {
    setBooking(prev => ({ ...prev, room }));
  }, []);

  const setDates = useCallback((checkIn, checkOut) => {
    setBooking(prev => ({ ...prev, checkIn, checkOut }));
  }, []);

  const setGuests = useCallback((adults, childrenCount) => {
    setBooking(prev => ({ ...prev, adults, children: childrenCount }));
  }, []);

  const setSpecialRequests = useCallback((text) => {
    setBooking(prev => ({ ...prev, specialRequests: text }));
  }, []);

  const getNights = useCallback(() => {
    return getDaysBetween(booking.checkIn, booking.checkOut);
  }, [booking.checkIn, booking.checkOut]);

  const getTotalPrice = useCallback(() => {
    if (!booking.room) return 0;
    const nights = getNights();
    return booking.room.price * nights;
  }, [booking.room, getNights]);

  const confirmBooking = useCallback(async (paymentData = {}, userId) => {
    if (!booking.room) {
      throw new Error('Xona tanlanmagan');
    }

    setLoading(true);
    setError(null);

    try {
      // Bron ma'lumotlarini tayyorlaymiz
      const bookingId = `BK-${Date.now()}`;
      const nights = getNights();
      const totalPrice = getTotalPrice();

      const guestName = user?.name || 'Mehmon';
      const phone = user?.phone || '+998 95 510 00 05';
      const newBooking = {
        id: bookingId,
        bookingId,
        roomName: booking.room.name || booking.room.title?.uz,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        adults: booking.adults,
        children: booking.children,
        nights,
        totalPrice,
        phone,
        guestName,
        email: user?.email || '',
        userId: userId || user?.id || null,
        specialRequests: booking.specialRequests,
        status: 'pending',
        paymentStatus: 'pending',
        paymentMethod: paymentData?.method || 'cash',
        createdAt: new Date().toISOString(),
      };

      const saved = localStorage.getItem('hotel_bookings');
      let storedBookings = [];
      try {
        const parsed = saved ? JSON.parse(saved) : [];
        storedBookings = Array.isArray(parsed) ? parsed : [];
      } catch {
        localStorage.removeItem('hotel_bookings');
      }
      const allBookings = [...storedBookings, newBooking];
      setBookings(allBookings);
      localStorage.setItem('hotel_bookings', JSON.stringify(allBookings));

      setBooking(initialBookingState);
      return newBooking;
    } catch (err) {
      console.error('Bron xatosi:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [booking, user, getNights, getTotalPrice]);

  const loadMyBookings = useCallback(() => {
    try {
      const saved = localStorage.getItem('hotel_bookings');
      if (saved) {
        setBookings(JSON.parse(saved));
      }
    } catch (err) {
      console.error('Bronlarni yuklashda xatolik:', err);
    }
  }, []);

  const getUserBookings = useCallback(() => {
    return bookings;
  }, [bookings]);

  const cancelBooking = useCallback((bookingId) => {
    const updatedBookings = bookings.map(b =>
      b.id === bookingId ? { ...b, status: 'cancelled' } : b
    );
    setBookings(updatedBookings);
    localStorage.setItem('hotel_bookings', JSON.stringify(updatedBookings));
  }, [bookings]);

  const resetBooking = useCallback(() => {
    setBooking(initialBookingState);
    setError(null);
  }, []);

  const value = {
    booking,
    bookings,
    loading,
    error,
    setRoom,
    setDates,
    setGuests,
    setSpecialRequests,
    getNights,
    getTotalPrice,
    confirmBooking,
    getUserBookings,
    cancelBooking,
    resetBooking,
    loadMyBookings,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};
