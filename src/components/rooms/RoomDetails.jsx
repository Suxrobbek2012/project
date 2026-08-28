import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaUsers, FaRulerCombined, FaBed, FaBuilding, FaChevronLeft, FaChevronRight, FaPhone } from 'react-icons/fa';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';
import RoomAmenities from './RoomAmenities';
import Button from '../common/Button';

const RoomDetailsComponent = ({ room }) => {
  const { t } = useLang();
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => setCurrentImage(p => (p + 1) % room.images.length);
  const prevImage = () => setCurrentImage(p => (p - 1 + room.images.length) % room.images.length);

  return (
    <div className="animate-fade-in">
      {/* Gallery */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-[400px] md:h-[500px] bg-surface-light">
        <img
          src={room.images[currentImage]}
          alt={`${room.name} - ${currentImage + 1}`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop';
          }}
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main info */}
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
                  {room.rating} ({room.reviews} {t(T.roomDetails.reviews) || 'sharh'})
                </span>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { icon: FaUsers,         label: t(T.roomDetails.capacity), value: `${room.capacity} ${t(T.roomDetails.guests)}` },
              { icon: FaRulerCombined, label: t(T.roomDetails.size),     value: `${room.size} m²` },
              { icon: FaBed,           label: t(T.roomDetails.bed),      value: room.beds          },
              { icon: FaBuilding,      label: t(T.roomDetails.floor),    value: room.floor         },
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

        {/* Sidebar — no price, only contact & book */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 glass rounded-2xl p-6 space-y-4">

            {/* Book button */}
            <Link to={`/booking/${room.id}`}>
              <Button fullWidth size="lg" className="animate-pulse-gold">
                {t(T.roomDetails.bookNow)}
              </Button>
            </Link>

            {/* Phone */}
            <a
              href="tel:+998955100005"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border border-border bg-surface hover:border-accent/40 hover:text-accent transition-all text-text-secondary text-sm font-medium"
            >
              <FaPhone className="text-accent flex-shrink-0" />
              +998 95 510 00 05
            </a>

            <p className="text-center text-text-muted text-xs">{t(T.roomDetails.freeCancel)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetailsComponent;
