import { createContext, useState, useCallback } from 'react';
import { getToday, getTomorrow, getDaysBetween } from '../utils/dateUtils';
import { calculateTotal } from '../utils/formatPrice';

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
  const [booking, setBooking] = useState(initialBookingState);
  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hotel_bookings') || '[]');
    } catch {
      return [];
    }
  });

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
    const totalGuests = booking.adults + booking.children;
    return calculateTotal(booking.room.price, nights, totalGuests);
  }, [booking.room, booking.adults, booking.children, getNights]);

  const confirmBooking = useCallback((userId, paymentData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newBooking = {
          id: `BK-${Date.now()}`,
          userId,
          roomId: booking.room.id,
          roomName: booking.room.name,
          roomImage: booking.room.images[0],
          checkIn: booking.checkIn,
          checkOut: booking.checkOut,
          adults: booking.adults,
          children: booking.children,
          nights: getNights(),
          totalPrice: getTotalPrice(),
          specialRequests: booking.specialRequests,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
          paymentMethod: paymentData ? `**** ${paymentData.cardNumber.slice(-4)}` : 'N/A',
        };

        const updatedBookings = [...bookings, newBooking];
        setBookings(updatedBookings);
        localStorage.setItem('hotel_bookings', JSON.stringify(updatedBookings));

        // Bron tugagandan keyin holatni tiklash
        setBooking(initialBookingState);

        resolve(newBooking);
      }, 1000);
    });
  }, [booking, bookings, getNights, getTotalPrice]);

  const getUserBookings = useCallback((userId) => {
    return bookings.filter(b => b.userId === userId);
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
  }, []);

  const value = {
    booking,
    bookings,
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
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};
