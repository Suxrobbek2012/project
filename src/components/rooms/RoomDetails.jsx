import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaStar, FaUsers, FaRulerCombined, FaBed,
  FaBuilding, FaChevronLeft, FaChevronRight, FaArrowRight,
} from 'react-icons/fa';
import { formatPrice, calculateDiscount } from '../../utils/formatPrice';
import RoomAmenities from './RoomAmenities';
import Button from '../common/Button';

const RoomDetailsComponent = ({ room }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const discount = calculateDiscount(room.originalPrice, room.price);

  const prev = () => setCurrentImage(i => (i - 1 + room.images.length) % room.images.length);
  const next = () => setCurrentImage(i => (i + 1) % room.images.length);

  return (
    <div className="animate-fade-in">

      {/* Image Gallery */}
      <div className="relative rounded-2xl overflow-hidden mb-8 bg-[#EDEAE3]" style={{ paddingBottom: '52%' }}>
        <img
          src={room.images[currentImage]}
          alt={`${room.name} — photo ${currentImage + 1}`}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-400"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

        {/* Arrows */}
        {room.images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#171717] shadow-md transition-all cursor-pointer"
              aria-label="Previous image"
            >
              <FaChevronLeft className="text-sm" />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#171717] shadow-md transition-all cursor-pointer"
              aria-label="Next image"
            >
              <FaChevronRight className="text-sm" />
            </button>
          </>
        )}

        {/* Thumbnails */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {room.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrentImage(i)}
              className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all cursor-pointer flex-shrink-0 ${
                i === currentImage ? 'border-white shadow-md' : 'border-transparent opacity-60 hover:opacity-80'
              }`}
              aria-label={`Photo ${i + 1}`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Discount badge */}
        {discount > 0 && (
          <div className="absolute top-4 left-4">
            <span className="badge-discount">−{discount}%</span>
          </div>
        )}
      </div>

      {/* Content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left — main info */}
        <div className="lg:col-span-2 space-y-8">

          {/* Title & rating */}
          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#171717] mb-3">
              {room.name}
            </h1>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar key={i} className={`text-sm ${i < Math.floor(room.rating) ? 'text-[#B89B5E]' : 'text-[#E8E5DF]'}`} />
                ))}
              </div>
              <span className="text-[#6B6B6B] text-sm">
                {room.rating} · {room.reviews} reviews
              </span>
            </div>
          </div>

          {/* Quick specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: FaUsers, label: 'Capacity', value: `${room.capacity} guests` },
              { icon: FaRulerCombined, label: 'Size', value: `${room.size} m²` },
              { icon: FaBed, label: 'Beds', value: room.beds },
              { icon: FaBuilding, label: 'Floor', value: `Floor ${room.floor}` },
            ].map((spec, i) => (
              <div key={i} className="flex flex-col gap-2 p-4 rounded-xl bg-[#F8F7F4] border border-[#E8E5DF]">
                <spec.icon className="text-[#B89B5E] text-sm" />
                <p className="text-[#9A9A9A] text-xs leading-none">{spec.label}</p>
                <p className="text-[#171717] text-sm font-medium leading-snug">{spec.value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-[#171717] mb-3">About this room</h3>
            <p className="text-[#4B4B4B] leading-relaxed text-sm">{room.longDescription}</p>
          </div>

          {/* Amenities */}
          <RoomAmenities amenities={room.amenities} />
        </div>

        {/* Right — booking sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-2xl p-6 border border-[#E8E5DF] shadow-lg">
            {/* Price */}
            <div className="text-center pb-5 mb-5 border-b border-[#E8E5DF]">
              <p className="text-xs text-[#9A9A9A] uppercase tracking-wider mb-1">Starting from</p>
              <div className="flex items-baseline justify-center gap-2">
                <span className="font-serif text-4xl font-bold text-[#171717]">
                  {formatPrice(room.price)}
                </span>
                <span className="text-[#9A9A9A] text-sm">/ night</span>
              </div>
              {discount > 0 && (
                <p className="text-sm text-[#9A9A9A] line-through mt-1">
                  {formatPrice(room.originalPrice)}
                </p>
              )}
            </div>

            <Link to={`/booking/${room.id}`}>
              <Button fullWidth size="lg" icon={FaArrowRight} iconPosition="right" className="mb-3">
                Book This Room
              </Button>
            </Link>
            <p className="text-center text-[#9A9A9A] text-xs">
              Free cancellation · Instant confirmation
            </p>

            {/* Rating recap */}
            <div className="mt-5 pt-5 border-t border-[#E8E5DF] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#B89B5E]/10 flex items-center justify-center flex-shrink-0">
                <FaStar className="text-[#B89B5E] text-sm" />
              </div>
              <div>
                <p className="text-[#171717] text-sm font-semibold">{room.rating} / 5.0</p>
                <p className="text-[#9A9A9A] text-xs">{room.reviews} verified reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetailsComponent;
