import { useParams, Link } from 'react-router-dom';
import { FaChevronRight } from 'react-icons/fa';
import { rooms, getRoomById } from '../data/rooms';
import RoomDetailsComponent from '../components/rooms/RoomDetails';
import RoomCard from '../components/rooms/RoomCard';
import EmptyState from '../components/common/EmptyState';
import { FaHome } from 'react-icons/fa';
import { useLang } from '../hooks/useLang';
import { translations as T } from '../i18n/translations';

const RoomDetailsPage = () => {
  const { id } = useParams();
  const { t } = useLang();
  const room = getRoomById(id);

  if (!room) {
    return (
      <main className="pt-32 pb-16">
        <div className="container-custom">
          <EmptyState
            icon={FaHome}
            title={t(T.roomsPage.notFound)}
            description={t(T.roomsPage.notFoundDesc)}
            action={() => { window.location.href = '/rooms'; }}
            actionLabel={t(T.roomDetails.breadRooms)}
          />
        </div>
      </main>
    );
  }

  const relatedRooms = rooms.filter(r => r.id !== room.id && (r.type === room.type || r.featured)).slice(0, 3);

  return (
    <main>
      {/* Breadcrumb */}
      <section className="pt-28 pb-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-text-muted animate-fade-in flex-wrap">
            <Link to="/" className="hover:text-accent transition-colors">{t(T.roomDetails.breadHome)}</Link>
            <FaChevronRight className="text-xs flex-shrink-0" />
            <Link to="/rooms" className="hover:text-accent transition-colors">{t(T.roomDetails.breadRooms)}</Link>
            <FaChevronRight className="text-xs flex-shrink-0" />
            <span className="text-accent truncate">{room.name}</span>
          </nav>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-custom">
          <RoomDetailsComponent room={room} />
        </div>
      </section>

      {relatedRooms.length > 0 && (
        <section className="section-padding bg-surface/30">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
                {t(T.roomDetails.relatedTag)}
              </p>
              <h2 className="section-title text-text-primary">
                {t(T.roomDetails.relatedTitle1)} <span className="text-gradient-gold">{t(T.roomDetails.relatedTitle2)}</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedRooms.map((r, i) => (
                <div key={r.id} className="animate-fade-in-up" style={{ animationDelay: `${i*0.15}s` }}>
                  <RoomCard room={r} />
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
