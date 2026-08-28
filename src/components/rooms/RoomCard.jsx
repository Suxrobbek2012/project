import { Link } from 'react-router-dom';
import { FaStar, FaUsers, FaRulerCombined, FaArrowRight, FaPhone } from 'react-icons/fa';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const RoomCard = ({ room }) => {
  const { t } = useLang();

  return (
    <div className="group bg-surface rounded-2xl overflow-hidden border border-border hover:border-accent/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-8px_rgba(0,0,0,0.5)]">
      {/* Image */}
      <div className="relative h-56 overflow-hidden flex-shrink-0 bg-surface-light">
        <img
          src={room.images[0]}
          alt={room.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop';
          }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />

        {/* Featured badge only */}
        {room.featured && (
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-0.5 rounded-md bg-accent/90 text-primary-dark text-xs font-semibold leading-5 backdrop-blur-sm">
              {t(T.roomCard.featured)}
            </span>
          </div>
        )}

        {/* Rating */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-md glass">
          <FaStar className="text-accent text-xs flex-shrink-0" />
          <span className="text-text-primary text-xs font-semibold">{room.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
          {room.name}
        </h3>
        <p className="text-sm text-text-secondary mb-4 line-clamp-2">
          {room.description}
        </p>

        {/* Info */}
        <div className="flex items-center gap-4 mb-4 text-text-muted text-xs">
          <span className="flex items-center gap-1.5">
            <FaUsers className="text-accent" />
            {room.capacity} {t(T.roomCard.guests)}
          </span>
          <span className="flex items-center gap-1.5">
            <FaRulerCombined className="text-accent" />
            {room.size} m²
          </span>
        </div>

        {/* CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-border gap-3 flex-wrap">
          <a
            href="tel:+998955100005"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-light border border-border text-text-secondary text-sm font-medium hover:border-accent/30 hover:text-accent transition-all duration-300 whitespace-nowrap"
          >
            <FaPhone className="text-xs text-accent" />
            +998 95 510 00 05
          </a>
          <Link
            to={`/rooms/${room.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/10 text-accent text-sm font-medium hover:bg-accent hover:text-primary-dark transition-all duration-300 whitespace-nowrap flex-shrink-0"
          >
            {t(T.roomCard.details)}
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
