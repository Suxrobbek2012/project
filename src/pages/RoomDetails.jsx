import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaStar } from 'react-icons/fa';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import RoomDetailsComponent from '../components/rooms/RoomDetails';
import RoomCard from '../components/rooms/RoomCard';
import { getRoomById, rooms } from '../data/rooms';
import Button from '../components/common/Button';

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const room = getRoomById(id);

  // Related rooms (same type or featured, excluding current)
  const relatedRooms = rooms
    .filter(r => r.id !== room?.id && (r.featured || r.type === room?.type))
    .slice(0, 3);

  if (!room) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="font-serif text-3xl text-text-primary mb-4">Xona topilmadi</h2>
            <p className="text-text-secondary mb-8">Bu xona mavjud emas yoki o'chirilgan.</p>
            <Button onClick={() => navigate('/rooms')} icon={FaArrowLeft} iconPosition="left">
              Barcha xonalar
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container-custom">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-text-muted mb-8 animate-fade-in">
            <Link to="/" className="hover:text-accent transition-colors">Bosh sahifa</Link>
            <span>/</span>
            <Link to="/rooms" className="hover:text-accent transition-colors">Xonalar</Link>
            <span>/</span>
            <span className="text-text-primary">{room.name}</span>
          </nav>

          {/* Room Details */}
          <RoomDetailsComponent room={room} />

          {/* Related Rooms */}
          {relatedRooms.length > 0 && (
            <section className="mt-20">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-2xl font-bold text-text-primary">
                  O'xshash <span className="text-gradient-gold">Xonalar</span>
                </h2>
                <Link
                  to="/rooms"
                  className="inline-flex items-center gap-2 text-accent text-sm font-medium hover:gap-3 transition-all"
                >
                  Barcha xonalar <FaArrowRight className="text-xs" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedRooms.map((r, i) => (
                  <div key={r.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 0.12}s` }}>
                    <RoomCard room={r} />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default RoomDetails;
