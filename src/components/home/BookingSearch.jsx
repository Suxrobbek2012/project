import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCalendarAlt, FaUsers, FaDoorOpen, FaSearch } from 'react-icons/fa';
import { useBooking } from '../../hooks/useBooking';
import { getToday, getTomorrow, getMinCheckoutDate } from '../../utils/dateUtils';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';
import Button from '../common/Button';

const BookingSearch = () => {
  const navigate = useNavigate();
  const { setDates, setGuests } = useBooking();
  const { t, lang } = useLang();

  const [checkIn,     setCheckIn]     = useState(getToday());
  const [checkOut,    setCheckOut]    = useState(getTomorrow());
  const [guests,      setGuestsLocal] = useState(2);
  const [roomsCount,  setRoomsCount]  = useState(1);

  const handleSearch = (e) => {
    e.preventDefault();
    setDates(checkIn, checkOut);
    setGuests(guests, 0);
    navigate('/rooms');
  };

  const guestLabel  = (n) => T.search.guestN[lang]?.(n) ?? `${n} mehmon`;
  const roomLabel   = (n) => T.search.roomN[lang]?.(n)  ?? `${n} xona`;

  return (
    <section className="relative -mt-20 z-20 container-custom">
      <form
        onSubmit={handleSearch}
        className="glass rounded-2xl p-6 md:p-8"
        aria-label={t(T.search.search)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 items-end">

          {/* Check-in */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaCalendarAlt className="text-accent text-xs flex-shrink-0" />
              {t(T.search.checkIn)}
            </label>
            <input
              type="date" value={checkIn} min={getToday()}
              onChange={(e) => {
                setCheckIn(e.target.value);
                if (e.target.value >= checkOut) {
                  const d = new Date(e.target.value);
                  d.setDate(d.getDate() + 1);
                  setCheckOut(d.toISOString().split('T')[0]);
                }
              }}
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary transition-all focus:border-accent focus:ring-1 focus:ring-accent/30"
            />
          </div>

          {/* Check-out */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaCalendarAlt className="text-accent text-xs flex-shrink-0" />
              {t(T.search.checkOut)}
            </label>
            <input
              type="date" value={checkOut} min={getMinCheckoutDate(checkIn)}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary transition-all focus:border-accent focus:ring-1 focus:ring-accent/30"
            />
          </div>

          {/* Guests */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaUsers className="text-accent text-xs flex-shrink-0" />
              {t(T.search.guests)}
            </label>
            <select
              value={guests}
              onChange={(e) => setGuestsLocal(parseInt(e.target.value))}
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary transition-all focus:border-accent focus:ring-1 focus:ring-accent/30 cursor-pointer"
            >
              {[1,2,3,4,5,6].map(n => (
                <option key={n} value={n}>{guestLabel(n)}</option>
              ))}
            </select>
          </div>

          {/* Rooms */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaDoorOpen className="text-accent text-xs flex-shrink-0" />
              {t(T.search.rooms)}
            </label>
            <select
              value={roomsCount}
              onChange={(e) => setRoomsCount(parseInt(e.target.value))}
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary transition-all focus:border-accent focus:ring-1 focus:ring-accent/30 cursor-pointer"
            >
              {[1,2,3,4,5].map(n => (
                <option key={n} value={n}>{roomLabel(n)}</option>
              ))}
            </select>
          </div>

          {/* Button */}
          <Button type="submit" fullWidth icon={FaSearch} className="h-[50px]">
            {t(T.search.search)}
          </Button>
        </div>
      </form>
    </section>
  );
};

export default BookingSearch;
