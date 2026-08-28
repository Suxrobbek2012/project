import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { getFeaturedRooms } from '../../data/rooms';
import RoomCard from '../rooms/RoomCard';
import useScrollReveal from '../../hooks/useScrollReveal';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const FeaturedRooms = () => {
  const { t } = useLang();
  const featuredRooms = getFeaturedRooms();
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef,   isVisible: gridVisible   } = useScrollReveal({ threshold: 0.05 });

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div
          ref={headerRef}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal ${headerVisible ? 'visible' : ''}`}
        >
          <div>
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
              {t(T.featured.tag)}
            </p>
            <h2 className="section-title text-text-primary">
              {t(T.featured.title1)}{' '}
              <span className="text-gradient-gold">{t(T.featured.title2)}</span>{' '}
              {t(T.featured.title3)}
            </h2>
            <p className="section-subtitle">{t(T.featured.subtitle)}</p>
          </div>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all duration-300 font-medium whitespace-nowrap"
          >
            {t(T.featured.allRooms)}
            <FaArrowRight className="text-sm" />
          </Link>
        </div>

        <div
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal ${gridVisible ? 'visible' : ''}`}
        >
          {featuredRooms.map((room, index) => (
            <div key={room.id} className="rounded-2xl" style={{ transitionDelay: `${index * 150}ms` }}>
              <RoomCard room={room} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedRooms;
