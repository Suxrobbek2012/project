import { FaCalendarAlt, FaMoon } from 'react-icons/fa';
import { getToday, getMinCheckoutDate, getDaysBetween } from '../../utils/dateUtils';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const DateSelector = ({ checkIn, checkOut, onDateChange }) => {
  const { t } = useLang();
  const nights = getDaysBetween(checkIn, checkOut);

  const handleCheckInChange = (e) => {
    const newIn = e.target.value;
    const minOut = getMinCheckoutDate(newIn);
    onDateChange(newIn, checkOut <= newIn ? minOut : checkOut);
  };

  const inputCls = 'w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary transition-all focus:border-accent focus:ring-1 focus:ring-accent/30';

  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">{t(T.booking.step1)}</h3>
      <p className="text-text-secondary text-sm mb-6">{t(T.booking.checkIn)} & {t(T.booking.checkOut)}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
            <FaCalendarAlt className="text-accent text-xs" /> {t(T.booking.checkIn)}
          </label>
          <input type="date" value={checkIn} min={getToday()} onChange={handleCheckInChange} className={inputCls} />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
            <FaCalendarAlt className="text-accent text-xs" /> {t(T.booking.checkOut)}
          </label>
          <input type="date" value={checkOut} min={getMinCheckoutDate(checkIn)}
            onChange={(e) => onDateChange(checkIn, e.target.value)} className={inputCls} />
        </div>
      </div>

      {nights > 0 && (
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/10 text-accent">
          <FaMoon className="text-sm" />
          <span className="text-sm font-medium">{nights} {t(T.booking.nights)}</span>
        </div>
      )}
    </div>
  );
};

export default DateSelector;
