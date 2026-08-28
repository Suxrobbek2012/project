import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaUsers, FaRulerCombined, FaBed, FaBuilding, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { formatPrice, calculateDiscount } from '../../utils/formatPrice';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';
import RoomAmenities from './RoomAmenities';
import Button from '../common/Button';

const RoomDetailsComponent = ({ room }) => {
  const { t } = useLang();
  const [currentImage, setCurrentImage] = useState(0);
  const discount = calculateDiscount(room.originalPrice, room.price);

  const nextImage = () => setCurrentImage(p => (p + 1) % room.images.length);
  const prevImage = () => setCurrentImage(p => (p - 1 + room.images.length) % room.images.length);

  return (
    <div className="animate-fade-in">
      {/* Gallery */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-[400px] md:h-[500px]">
        <img
          src={room.images[currentImage]}
          alt={`${room.name} - ${currentImage + 1}`}
          className="w-full h-full object-cover transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />

        <button onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-accent/20 transition-all cursor-pointer">
          <FaChevronLeft />
        </button>
        <button onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-accent/20 transition-all cursor-pointer">
          <FaChevronRight />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {room.images.map((img, i) => (
            <button key={i} onClick={() => setCurrentImage(i)}
              className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${i === currentImage ? 'border-accent' : 'border-transparent opacity-70'}`}>
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {discount > 0 && (
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-lg bg-error/90 text-white text-sm font-semibold">-{discount}%</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-text-primary mb-2">{room.name}</h1>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <FaStar key={i} className={`text-sm ${i < room.rating ? 'text-accent' : 'text-surface-lighter'}`} />
                  ))}
                </div>
                <span className="text-text-secondary text-sm">
                  {room.rating} ({T.roomDetails.reviews.uz?.(room.reviews) || `${room.reviews} sharh`})
                </span>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { icon: FaUsers,         label: t(T.roomDetails.capacity),    value: `${room.capacity} ${t(T.roomDetails.guests)}` },
              { icon: FaRulerCombined, label: t(T.roomDetails.size),        value: `${room.size} m²`   },
              { icon: FaBed,           label: t(T.roomDetails.bed),         value: room.beds           },
              { icon: FaBuilding,      label: t(T.roomDetails.floor),       value: room.floor          },
            ].map((info, i) => (
              <div key={i} className="p-4 rounded-xl bg-surface border border-border overflow-hidden">
                <info.icon className="text-accent mb-2 flex-shrink-0" />
                <p className="text-text-muted text-xs truncate">{info.label}</p>
                <p className="text-text-primary text-sm font-medium leading-snug break-words">{info.value}</p>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text-primary mb-4">{t(T.roomDetails.description)}</h3>
            <p className="text-text-secondary leading-relaxed">{room.longDescription}</p>
          </div>

          <RoomAmenities amenities={room.amenities} />
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 glass rounded-2xl p-6">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-3xl font-bold text-accent">{formatPrice(room.price)}</span>
                <span className="text-text-muted">{t(T.roomDetails.perNight)}</span>
              </div>
              {discount > 0 && (
                <p className="text-text-muted text-sm line-through">{formatPrice(room.originalPrice)}</p>
              )}
            </div>
            <Link to={`/booking/${room.id}`}>
              <Button fullWidth size="lg" className="mb-4 animate-pulse-gold">{t(T.roomDetails.bookNow)}</Button>
            </Link>
            <p className="text-center text-text-muted text-xs">{t(T.roomDetails.freeCancel)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetailsComponent;
