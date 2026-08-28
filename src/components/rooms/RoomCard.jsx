import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaUsers, FaBed, FaArrowRight } from 'react-icons/fa';
import { formatPrice, calculateDiscount } from '../../utils/formatPrice';

const RoomCard = ({ room }) => {
  const [imgError, setImgError] = useState(false);
  const discount = calculateDiscount(room.originalPrice, room.price);

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-[#E8E5DF] shadow-sm hover:shadow-xl hover:border-[#D4CFC6] transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">

      {/* Image — fixed aspect ratio, never collapses */}
      <div className="relative w-full overflow-hidden bg-[#EDEAE3]" style={{ paddingBottom: '62.5%' }}>
        {!imgError ? (
          <img
            src={room.images[0]}
            alt={room.name}
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#EDEAE3] text-[#9A9A9A]">
            <FaBed className="text-3xl mb-2 opacity-40" />
            <span className="text-xs">Image unavailable</span>
          </div>
        )}

        {/* Dark gradient for badges readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

        {/* Top-left badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {discount > 0 && (
            <span className="badge-discount">−{discount}%</span>
          )}
          {room.featured && (
            <span className="badge-featured">Best Value</span>
          )}
        </div>

        {/* Top-right rating */}
        <div className="absolute top-3 right-3">
          <div className="badge-rating">
            <FaStar className="text-[#B89B5E] text-[10px]" />
            <span>{room.rating}</span>
          </div>
        </div>
      </div>

      {/* Content — flex-grow so all cards match height */}
      <div className="flex flex-col flex-1 p-5">

        {/* Title */}
        <h3 className="font-serif text-[1.05rem] font-semibold text-[#171717] mb-1.5 group-hover:text-[#B89B5E] transition-colors duration-200 leading-snug">
          {room.name}
        </h3>

        {/* Description — clamped to 2 lines */}
        <p className="text-sm text-[#6B6B6B] line-clamp-2 leading-relaxed mb-3">
          {room.description}
        </p>

        {/* Room specs */}
        <div className="flex items-center gap-4 text-xs text-[#6B6B6B] mb-4">
          <span className="flex items-center gap-1.5">
            <FaUsers className="text-[#B89B5E] text-[10px] flex-shrink-0" />
            {room.capacity} guests
          </span>
          <span className="flex items-center gap-1.5">
            <FaBed className="text-[#B89B5E] text-[10px] flex-shrink-0" />
            <span className="truncate max-w-[110px]">{room.beds}</span>
          </span>
        </div>

        {/* Spacer pushes price+CTA to bottom */}
        <div className="flex-1" />

        {/* Price + CTA */}
        <div className="flex items-end justify-between pt-4 border-t border-[#E8E5DF] gap-3">
          <div className="min-w-0">
            <p className="text-xs text-[#9A9A9A] mb-0.5 leading-none">From</p>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-xl font-bold text-[#171717] leading-none">
                {formatPrice(room.price)}
              </span>
              <span className="text-xs text-[#9A9A9A] whitespace-nowrap">/ night</span>
            </div>
            {discount > 0 && (
              <p className="text-xs text-[#9A9A9A] line-through mt-0.5 leading-none">
                {formatPrice(room.originalPrice)}
              </p>
            )}
          </div>

          <Link
            to={`/rooms/${room.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#171717] text-white text-xs font-semibold hover:bg-[#B89B5E] transition-all duration-200 whitespace-nowrap flex-shrink-0"
          >
            View Details
            <FaArrowRight className="text-[9px]" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default RoomCard;
