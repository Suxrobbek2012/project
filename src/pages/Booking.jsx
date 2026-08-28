import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaArrowLeft, FaPhone } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { useBooking } from '../hooks/useBooking';
import { useLang } from '../hooks/useLang';
import { getRoomById } from '../data/rooms';
import { translations as T } from '../i18n/translations';
import BookingForm from '../components/booking/BookingForm';
import Button from '../components/common/Button';

const Booking = () => {
  const { roomId } = useParams();
  const navigate   = useNavigate();
  const { isAuthenticated } = useAuth();
  const { setRoom, booking } = useBooking();
  const { t } = useLang();

  const room = roomId ? getRoomById(roomId) : booking.room;

  useEffect(() => {
    if (roomId) {
      const found = getRoomById(roomId);
      if (found) setRoom(found);
    }
  }, [roomId, setRoom]);

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-md w-full glass rounded-2xl p-8 text-center animate-fade-in-up">
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
            <FaArrowLeft className="text-accent text-2xl" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-text-primary mb-3">{t(T.booking.requireLogin)}</h2>
          <p className="text-text-secondary text-sm mb-6">{t(T.booking.requireMsg)}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/login" state={{ from: `/booking${roomId ? `/${roomId}` : ''}` }}>
              <Button>{t(T.nav.login)}</Button>
            </Link>
            <Link to="/rooms">
              <Button variant="outline">{t(T.booking.seeRooms)}</Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!room) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-md w-full glass rounded-2xl p-8 text-center animate-fade-in-up">
          <h2 className="font-serif text-2xl font-bold text-text-primary mb-3">{t(T.booking.noRoom)}</h2>
          <p className="text-text-secondary text-sm mb-6">{t(T.booking.noRoomMsg)}</p>
          <Link to="/rooms"><Button>{t(T.booking.seeRooms)}</Button></Link>
        </div>
      </main>
    );
  }

  const handleComplete = (result) => {
    navigate('/booking/success', { state: { booking: result } });
  };

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container-custom max-w-4xl mx-auto">
        <div className="mb-8 animate-fade-in-down">
          <button onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors text-sm mb-4 cursor-pointer">
            <FaArrowLeft className="text-xs" />
            {t(T.booking.back)}
          </button>
          <h1 className="font-serif text-3xl font-bold text-text-primary">{t(T.booking.title)}</h1>
          <p className="text-text-secondary mt-1">
            <span className="text-accent font-medium">{room.name}</span>
          </p>
        </div>

        {/* Room preview */}
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface border border-border mb-8 animate-fade-in">
          <img src={room.images[0]} alt={room.name}
            className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-text-primary truncate">{room.name}</h3>
            <p className="text-text-muted text-sm truncate">{room.beds} · {room.size} m²</p>
          </div>
          <div className="text-right flex-shrink-0">
            <a href="tel:+998955100005" className="flex items-center gap-1.5 text-accent text-sm font-medium hover:text-accent-light transition-colors">
              <FaPhone className="text-xs" />
              +998 95 510 00 05
            </a>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in-up">
          <BookingForm room={room} onComplete={handleComplete} />
        </div>
      </div>
    </main>
  );
};

export default Booking;
