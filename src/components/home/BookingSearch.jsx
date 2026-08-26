import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCalendarAlt, FaUsers, FaSearch } from 'react-icons/fa';
import { useBooking } from '../../hooks/useBooking';
import { getToday, getTomorrow, getMinCheckoutDate } from '../../utils/dateUtils';
import Button from '../common/Button';

const BookingSearch = () => {
  const navigate = useNavigate();
  const { setDates, setGuests } = useBooking();

  const [checkIn, setCheckIn] = useState(getToday());
  const [checkOut, setCheckOut] = useState(getTomorrow());
  const [guests, setGuestsLocal] = useState(2);

  const handleSearch = (e) => {
    e.preventDefault();
    setDates(checkIn, checkOut);
    setGuests(guests, 0);
    navigate('/rooms');
  };

  return (
    <section className="relative -mt-20 z-20 container-custom">
      <form
        onSubmit={handleSearch}
        className="glass rounded-2xl p-6 md:p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 items-end">
          {/* Check-in */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaCalendarAlt className="text-accent text-xs" />
              Kirish sanasi
            </label>
            <input
              type="date"
              value={checkIn}
              min={getToday()}
              onChange={(e) => {
                setCheckIn(e.target.value);
                if (e.target.value >= checkOut) {
                  const next = new Date(e.target.value);
                  next.setDate(next.getDate() + 1);
                  setCheckOut(next.toISOString().split('T')[0]);
                }
              }}
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary transition-all focus:border-accent focus:ring-1 focus:ring-accent/30"
            />
          </div>

          {/* Check-out */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaCalendarAlt className="text-accent text-xs" />
              Chiqish sanasi
            </label>
            <input
              type="date"
              value={checkOut}
              min={getMinCheckoutDate(checkIn)}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary transition-all focus:border-accent focus:ring-1 focus:ring-accent/30"
            />
          </div>

          {/* Guests */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaUsers className="text-accent text-xs" />
              Mehmonlar
            </label>
            <select
              value={guests}
              onChange={(e) => setGuestsLocal(parseInt(e.target.value))}
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary transition-all focus:border-accent focus:ring-1 focus:ring-accent/30 cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map(n => (
                <option key={n} value={n}>{n} mehmon</option>
              ))}
            </select>
          </div>

          {/* Search Button */}
          <Button
            type="submit"
            fullWidth
            icon={FaSearch}
            className="h-[50px]"
          >
            Qidirish
          </Button>
        </div>
      </form>
    </section>
  );
};

export default BookingSearch;
