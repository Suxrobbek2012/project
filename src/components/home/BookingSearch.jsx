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

  const fieldClass =
    'w-full bg-white border border-[#E8E5DF] rounded-xl px-4 py-3 text-[#171717] text-sm placeholder-[#9A9A9A] focus:border-[#B89B5E] focus:ring-2 focus:ring-[#B89B5E]/15 transition-all duration-200 outline-none';

  return (
    <section className="relative z-20 -mt-10 pb-0" aria-label="Search availability">
      <div className="container-custom">
        <div className="bg-white rounded-2xl shadow-xl border border-[#E8E5DF] px-6 py-5 md:px-8 md:py-6">
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">

              {/* Check-in */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#9A9A9A] mb-2 uppercase tracking-wider">
                  <FaCalendarAlt className="text-[#B89B5E]" />
                  Check-in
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
                  className={fieldClass}
                />
              </div>

              {/* Check-out */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#9A9A9A] mb-2 uppercase tracking-wider">
                  <FaCalendarAlt className="text-[#B89B5E]" />
                  Check-out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  min={getMinCheckoutDate(checkIn)}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className={fieldClass}
                />
              </div>

              {/* Guests */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#9A9A9A] mb-2 uppercase tracking-wider">
                  <FaUsers className="text-[#B89B5E]" />
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuestsLocal(parseInt(e.target.value))}
                  className={`${fieldClass} cursor-pointer appearance-none`}
                >
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>

              {/* Search */}
              <Button
                type="submit"
                fullWidth
                icon={FaSearch}
                className="h-[46px] bg-[#171717] text-white hover:bg-[#B89B5E] border-0"
              >
                Search
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingSearch;
