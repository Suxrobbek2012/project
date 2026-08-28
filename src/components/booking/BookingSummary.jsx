import { FaCalendarCheck, FaCalendarTimes, FaMoon, FaUsers, FaChild } from 'react-icons/fa';
import { useBooking } from '../../hooks/useBooking';
import { useLang } from '../../hooks/useLang';
import { formatPrice } from '../../utils/formatPrice';
import { formatDate } from '../../utils/dateUtils';
import { translations as T } from '../../i18n/translations';

const BookingSummary = ({ room, specialRequests, onSpecialRequestsChange }) => {
  const { t } = useLang();
  const { booking, getNights, getTotalPrice } = useBooking();
  const nights     = getNights();
  const totalPrice = getTotalPrice();

  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-6">{t(T.booking.summary)}</h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Room info */}
        <div className="glass rounded-xl p-5">
          <div className="flex gap-4 mb-4">
            <img src={room.images[0]} alt={room.name}
              className="w-24 h-20 rounded-lg object-cover flex-shrink-0" />
            <div className="min-w-0">
              <h4 className="font-semibold text-text-primary truncate">{room.name}</h4>
              <p className="text-text-muted text-sm">{room.beds}</p>
              <p className="text-accent font-semibold mt-1">
                {formatPrice(room.price)} {t(T.booking.perNight)}
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-border">
            {[
              { icon: FaCalendarCheck, label: t(T.booking.checkIn),  value: formatDate(booking.checkIn)  },
              { icon: FaCalendarTimes, label: t(T.booking.checkOut), value: formatDate(booking.checkOut) },
              { icon: FaMoon,          label: t(T.booking.step1),    value: `${nights} ${t(T.booking.nights)}` },
              { icon: FaUsers,         label: t(T.booking.adults),   value: booking.adults },
              ...(booking.children > 0
                ? [{ icon: FaChild, label: t(T.booking.children), value: booking.children }]
                : []),
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-text-secondary text-sm">
                  <Icon className="text-accent text-xs flex-shrink-0" /> {label}
                </span>
                <span className="text-text-primary text-sm font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Price + special requests */}
        <div>
          <div className="glass rounded-xl p-5 mb-4">
            <h4 className="font-semibold text-text-primary mb-4">{t(T.booking.priceBreak)}</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">
                  {formatPrice(room.price)} × {nights} {t(T.booking.nights)}
                </span>
                <span className="text-text-primary">{formatPrice(room.price * nights)}</span>
              </div>
              {(booking.adults + booking.children) > 2 && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">{t(T.booking.extraGuest)}</span>
                  <span className="text-text-primary">{formatPrice(totalPrice - room.price * nights)}</span>
                </div>
              )}
              <div className="flex justify-between pt-3 border-t border-border">
                <span className="text-text-primary font-semibold">{t(T.booking.total)}</span>
                <span className="text-xl font-bold text-accent">{formatPrice(totalPrice)}</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              {t(T.booking.specialReq)}
            </label>
            <textarea
              value={specialRequests}
              onChange={(e) => onSpecialRequestsChange(e.target.value)}
              placeholder={t(T.booking.specialPH)}
              rows={3}
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted resize-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
