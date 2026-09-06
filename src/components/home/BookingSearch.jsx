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
    <section className="relative pt-24 pb-8" style={{ backgroundColor: '#1a1a2e' }}>
      <div className="container-custom">
        <form
          onSubmit={handleSearch}
          className="bg-white shadow-2xl rounded-2xl p-6 md:p-8 border-2 border-accent"
          aria-label={t(T.search.search)}
        >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 items-end">

          {/* Check-in */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2">
              <FaCalendarAlt className="text-accent text-xs flex-shrink-0" />
              <span className="text-gray-800">{t(T.search.checkIn)}</span>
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
              className="w-full bg-white border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 font-medium transition-all focus:border-accent focus:ring-2 focus:ring-accent/40"
            />
          </div>

          {/* Check-out */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2">
              <FaCalendarAlt className="text-accent text-xs flex-shrink-0" />
              <span className="text-gray-800">{t(T.search.checkOut)}</span>
            </label>
            <input
              type="date" value={checkOut} min={getMinCheckoutDate(checkIn)}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-white border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 font-medium transition-all focus:border-accent focus:ring-2 focus:ring-accent/40"
            />
          </div>

          {/* Guests */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2">
              <FaUsers className="text-accent text-xs flex-shrink-0" />
              <span className="text-gray-800">{t(T.search.guests)}</span>
            </label>
            <select
              value={guests}
              onChange={(e) => setGuestsLocal(parseInt(e.target.value))}
              className="w-full bg-white border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 font-medium transition-all focus:border-accent focus:ring-2 focus:ring-accent/40 cursor-pointer"
            >
              {[1,2,3,4,5,6].map(n => (
                <option key={n} value={n} className="text-gray-900 bg-white">{guestLabel(n)}</option>
              ))}
            </select>
          </div>

          {/* Rooms */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2">
              <FaDoorOpen className="text-accent text-xs flex-shrink-0" />
              <span className="text-gray-800">{t(T.search.rooms)}</span>
            </label>
            <select
              value={roomsCount}
              onChange={(e) => setRoomsCount(parseInt(e.target.value))}
              className="w-full bg-white border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 font-medium transition-all focus:border-accent focus:ring-2 focus:ring-accent/40 cursor-pointer"
            >
              {[1,2,3,4,5].map(n => (
                <option key={n} value={n} className="text-gray-900 bg-white">{roomLabel(n)}</option>
              ))}
            </select>
          </div>

          {/* Button */}
          <Button type="submit" fullWidth icon={FaSearch} className="h-[50px]">
            {t(T.search.search)}
          </Button>
        </div>
      </form>
      </div>
    </section>
  );
};

export default BookingSearch;
