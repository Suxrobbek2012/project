import { FaCalendarAlt, FaMoon } from 'react-icons/fa';
import { getToday, getMinCheckoutDate, getDaysBetween } from '../../utils/dateUtils';

const DateSelector = ({ checkIn, checkOut, onDateChange }) => {
  const nights = getDaysBetween(checkIn, checkOut);

  const handleCheckInChange = (e) => {
    const newCheckIn = e.target.value;
    const minCheckout = getMinCheckoutDate(newCheckIn);
    if (checkOut <= newCheckIn) {
      onDateChange(newCheckIn, minCheckout);
    } else {
      onDateChange(newCheckIn, checkOut);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">Sanalarni tanlang</h3>
      <p className="text-text-secondary text-sm mb-6">Kirish va chiqish sanalarini belgilang</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg">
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
            onChange={handleCheckInChange}
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all"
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
            onChange={(e) => onDateChange(checkIn, e.target.value)}
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all"
          />
        </div>
      </div>

      {/* Nights Info */}
      {nights > 0 && (
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/10 text-accent">
          <FaMoon className="text-sm" />
          <span className="text-sm font-medium">{nights} kecha</span>
        </div>
      )}
    </div>
  );
};

export default DateSelector;
