import { useParams, Link } from 'react-router-dom';
import { FaChevronRight, FaHome } from 'react-icons/fa';
import { rooms, getRoomById } from '../data/rooms';
import RoomDetailsComponent from '../components/rooms/RoomDetails';
import RoomCard from '../components/rooms/RoomCard';
import EmptyState from '../components/common/EmptyState';

const RoomDetailsPage = () => {
  const { id } = useParams();
  const room = getRoomById(id);

  if (!room) {
    return (
      <main className="pt-32 pb-16">
        <div className="container-custom">
          <EmptyState
            icon={FaHome}
            title="Xona topilmadi"
            description="Siz qidirayotgan xona mavjud emas yoki o'chirilgan."
            action={() => window.location.href = '/rooms'}
            actionLabel="Barcha xonalarga qaytish"
          />
        </div>
      </main>
    );
  }

  // Related rooms - same type or featured, excluding current
  const relatedRooms = rooms
    .filter(r => r.id !== room.id && (r.type === room.type || r.featured))
    .slice(0, 3);

  return (
    <main>
      {/* Breadcrumb */}
      <section className="pt-28 pb-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-text-muted animate-fade-in">
            <Link to="/" className="hover:text-accent transition-colors">Bosh sahifa</Link>
            <FaChevronRight className="text-xs" />
            <Link to="/rooms" className="hover:text-accent transition-colors">Xonalar</Link>
            <FaChevronRight className="text-xs" />
            <span className="text-accent">{room.name}</span>
          </nav>
        </div>
      </section>

      {/* Room Details */}
      <section className="pb-16">
        <div className="container-custom">
          <RoomDetailsComponent room={room} />
        </div>
      </section>

      {/* Related Rooms */}
      {relatedRooms.length > 0 && (
        <section className="section-padding bg-surface/30">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
                Boshqa xonalar
              </p>
              <h2 className="section-title text-text-primary">
                O'xshash <span className="text-gradient-gold">Xonalar</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedRooms.map((relatedRoom, index) => (
                <div
                  key={relatedRoom.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <RoomCard room={relatedRoom} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default RoomDetailsPage;
