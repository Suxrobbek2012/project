import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import BookingForm from '../components/booking/BookingForm';
import { getRoomById } from '../data/rooms';
import { useBooking } from '../hooks/useBooking';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setRoom } = useBooking();
  const room = getRoomById(id);

  useEffect(() => {
    if (room) {
      setRoom(room);
    }
  }, [room, setRoom]);

  if (!room) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-text-secondary mb-4">Xona topilmadi</p>
            <Link to="/rooms" className="text-accent hover:underline">
              Barcha xonalar
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const handleComplete = (booking) => {
    navigate('/booking/success', { state: { booking } });
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container-custom max-w-4xl mx-auto">
          {/* Back */}
          <Link
            to={`/rooms/${room.id}`}
            className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors mb-8 text-sm"
          >
            <FaArrowLeft className="text-xs" /> Xona sahifasiga qaytish
          </Link>

          <div className="glass rounded-2xl p-6 md:p-10">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border">
              <img
                src={room.images[0]}
                alt={room.name}
                className="w-20 h-16 rounded-xl object-cover"
              />
              <div>
                <h1 className="font-serif text-2xl font-bold text-text-primary">{room.name}</h1>
                <p className="text-text-muted text-sm">{room.beds} • {room.size} m²</p>
              </div>
            </div>

            <BookingForm room={room} onComplete={handleComplete} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Booking;
