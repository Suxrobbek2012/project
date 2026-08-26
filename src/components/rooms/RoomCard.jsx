import { Link } from 'react-router-dom';
import { FaStar, FaUsers, FaRulerCombined, FaArrowRight } from 'react-icons/fa';
import { formatPrice, calculateDiscount } from '../../utils/formatPrice';

const RoomCard = ({ room }) => {
  const discount = calculateDiscount(room.originalPrice, room.price);

  return (
    <div className="group bg-surface rounded-2xl overflow-hidden border border-border hover:border-accent/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/5">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={room.images[0]}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {discount > 0 && (
            <span className="px-3 py-1 rounded-lg bg-error/90 text-white text-xs font-semibold">
              -{discount}%
            </span>
          )}
          {room.featured && (
            <span className="px-3 py-1 rounded-lg bg-accent/90 text-primary-dark text-xs font-semibold">
              Tavsiya
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-lg glass">
          <FaStar className="text-accent text-xs" />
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
            {room.capacity} kishi
          </span>
          <span className="flex items-center gap-1.5">
            <FaRulerCombined className="text-accent" />
            {room.size} m²
          </span>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <span className="text-xl font-bold text-accent">{formatPrice(room.price)}</span>
            <span className="text-text-muted text-sm"> / kecha</span>
            {discount > 0 && (
              <p className="text-text-muted text-xs line-through">{formatPrice(room.originalPrice)}</p>
            )}
          </div>
          <Link
            to={`/rooms/${room.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/10 text-accent text-sm font-medium hover:bg-accent hover:text-primary-dark transition-all duration-300"
          >
            Batafsil
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
