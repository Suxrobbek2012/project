import { useLocation, Link } from 'react-router-dom';
import { FaCheckCircle, FaCalendarCheck, FaMoon, FaUsers, FaHome, FaUser } from 'react-icons/fa';
import { formatDate } from '../utils/dateUtils';
import { useLang } from '../hooks/useLang';
import { translations as T } from '../i18n/translations';
import Button from '../components/common/Button';

const BookingSuccess = () => {
  const location = useLocation();
  const { t }    = useLang();
  const data     = location.state?.booking;

  if (!data) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-md w-full text-center animate-fade-in-up">
          <h2 className="font-serif text-2xl font-bold text-text-primary mb-3">{t(T.bookingSuccess.notFound)}</h2>
          <p className="text-text-secondary text-sm mb-6">{t(T.bookingSuccess.notFoundMsg)}</p>
          <Link to="/"><Button>{t(T.bookingSuccess.toHome)}</Button></Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-24">
      <div className="w-full max-w-md animate-fade-in-up">

        <div className="text-center mb-6">
          <div className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-5 animate-pulse-gold">
            <FaCheckCircle className="text-success text-5xl" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-text-primary mb-2">{t(T.bookingSuccess.title)}</h1>
          <p className="text-text-secondary text-sm">{t(T.bookingSuccess.subtitle)}</p>
        </div>

        <div className="glass rounded-2xl p-6 mb-6 space-y-4">
          {/* ID */}
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <span className="text-text-muted text-sm">{t(T.bookingSuccess.bookingId)}</span>
            <span className="font-mono text-accent font-semibold text-sm">{data.id}</span>
          </div>

          {/* Room */}
          <div className="flex items-center gap-3">
            <img src={data.roomImage} alt={data.roomName}
              className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
            <div className="min-w-0">
              <p className="font-semibold text-text-primary truncate">{data.roomName}</p>
              <p className="text-text-muted text-xs">{data.paymentMethod}</p>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-2 pt-2 border-t border-border">
            {[
              { icon: FaCalendarCheck, label: t(T.bookingSuccess.checkIn),  value: formatDate(data.checkIn)  },
              { icon: FaCalendarCheck, label: t(T.bookingSuccess.checkOut), value: formatDate(data.checkOut) },
              { icon: FaMoon,          label: t(T.bookingSuccess.nights),   value: `${data.nights}` },
              { icon: FaUsers,         label: t(T.bookingSuccess.guests),
                value: `${data.adults} ${t(T.bookingSuccess.adults)}${data.children > 0 ? `, ${data.children} ${t(T.bookingSuccess.children)}` : ''}` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-text-secondary">
                  <Icon className="text-accent text-xs flex-shrink-0" /> {label}
                </span>
                <span className="text-text-primary font-medium">{value}</span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <span className="text-text-primary font-semibold">{t(T.bookingSuccess.total)}</span>
              <a href="tel:+998955100005" className="text-accent font-semibold hover:text-accent-light transition-colors">
                +998 95 510 00 05
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/" className="flex-1">
            <Button variant="outline" fullWidth icon={FaHome}>{t(T.bookingSuccess.toHome)}</Button>
          </Link>
          <Link to="/profile" className="flex-1">
            <Button fullWidth icon={FaUser} iconPosition="right">{t(T.bookingSuccess.toProfile)}</Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default BookingSuccess;
