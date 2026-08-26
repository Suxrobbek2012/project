import { FaCalendarCheck, FaCalendarTimes, FaMoon, FaUsers, FaChild } from 'react-icons/fa';
import { useBooking } from '../../hooks/useBooking';
import { formatPrice } from '../../utils/formatPrice';
import { formatDate } from '../../utils/dateUtils';

const BookingSummary = ({ room, specialRequests, onSpecialRequestsChange }) => {
  const { booking, getNights, getTotalPrice } = useBooking();
  const nights = getNights();
  const totalPrice = getTotalPrice();

  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-6">Bron xulosasi</h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Room Info */}
        <div className="glass rounded-xl p-5">
          <div className="flex gap-4 mb-4">
            <img
              src={room.images[0]}
              alt={room.name}
              className="w-24 h-20 rounded-lg object-cover"
            />
            <div>
              <h4 className="font-semibold text-text-primary">{room.name}</h4>
              <p className="text-text-muted text-sm">{room.beds}</p>
              <p className="text-accent font-semibold mt-1">
                {formatPrice(room.price)} / kecha
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-text-secondary text-sm">
                <FaCalendarCheck className="text-accent text-xs" /> Kirish
              </span>
              <span className="text-text-primary text-sm font-medium">{formatDate(booking.checkIn)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-text-secondary text-sm">
                <FaCalendarTimes className="text-accent text-xs" /> Chiqish
              </span>
              <span className="text-text-primary text-sm font-medium">{formatDate(booking.checkOut)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-text-secondary text-sm">
                <FaMoon className="text-accent text-xs" /> Kechalar
              </span>
              <span className="text-text-primary text-sm font-medium">{nights} kecha</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-text-secondary text-sm">
                <FaUsers className="text-accent text-xs" /> Kattalar
              </span>
              <span className="text-text-primary text-sm font-medium">{booking.adults}</span>
            </div>
            {booking.children > 0 && (
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-text-secondary text-sm">
                  <FaChild className="text-accent text-xs" /> Bolalar
                </span>
                <span className="text-text-primary text-sm font-medium">{booking.children}</span>
              </div>
            )}
          </div>
        </div>

        {/* Price Breakdown */}
        <div>
          <div className="glass rounded-xl p-5 mb-4">
            <h4 className="font-semibold text-text-primary mb-4">Narx tafsiloti</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">
                  {formatPrice(room.price)} × {nights} kecha
                </span>
                <span className="text-text-primary">{formatPrice(room.price * nights)}</span>
              </div>
              {booking.adults + booking.children > 2 && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Qo'shimcha mehmon to'lovi</span>
                  <span className="text-text-primary">
                    {formatPrice(totalPrice - room.price * nights)}
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-3 border-t border-border">
                <span className="text-text-primary font-semibold">Jami</span>
                <span className="text-xl font-bold text-accent">{formatPrice(totalPrice)}</span>
              </div>
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Maxsus so'rovlar (ixtiyoriy)
            </label>
            <textarea
              value={specialRequests}
              onChange={(e) => onSpecialRequestsChange(e.target.value)}
              placeholder="Masalan: yuqori qavatdagi xona, bolalar uchun karavot..."
              rows={3}
              className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary placeholder-text-muted resize-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
