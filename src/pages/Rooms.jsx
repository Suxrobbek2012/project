import { useState, useMemo } from 'react';
import { rooms } from '../data/rooms';
import RoomCard from '../components/rooms/RoomCard';
import RoomFilters from '../components/rooms/RoomFilters';
import EmptyState from '../components/common/EmptyState';
import { FaBed } from 'react-icons/fa';
import { useLang } from '../hooks/useLang';
import { translations as T } from '../i18n/translations';

const Rooms = () => {
  const { t, lang } = useLang();

  const [filters, setFilters] = useState({ type: 'all', priceRange: 'all', capacity: 'all' });
  const [sort, setSort] = useState('recommended');

  const handleFilterChange = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));

  // Localized room type options
  const roomTypeOptions = [
    { value: 'all',          label: t(T.filters.allRooms)   },
    { value: 'standard',     label: 'Standard'               },
    { value: 'deluxe',       label: 'Deluxe'                 },
    { value: 'suite',        label: 'Suite'                  },
    { value: 'family',       label: { uz: 'Oilaviy', ru: 'Семейный', en: 'Family' }[lang] },
    { value: 'penthouse',    label: 'Penthouse'               },
    { value: 'presidential', label: 'Presidential'            },
  ];

  const filteredRooms = useMemo(() => {
    let result = [...rooms];
    if (filters.type !== 'all') result = result.filter(r => r.type === filters.type);
    if (filters.priceRange !== 'all') {
      if (filters.priceRange.includes('+')) {
        const min = parseInt(filters.priceRange);
        result = result.filter(r => r.price >= min);
      } else {
        const [min, max] = filters.priceRange.split('-').map(Number);
        result = result.filter(r => r.price >= min && r.price <= max);
      }
    }
    if (filters.capacity !== 'all') {
      const max = parseInt(filters.capacity);
      result = result.filter(r => r.capacity <= max);
    }
    switch (sort) {
      case 'price-low':  result.sort((a,b) => a.price - b.price); break;
      case 'price-high': result.sort((a,b) => b.price - a.price); break;
      case 'rating':     result.sort((a,b) => b.rating - a.rating); break;
      case 'size':       result.sort((a,b) => b.size - a.size); break;
      default:           result.sort((a,b) => (b.featured?1:0)-(a.featured?1:0));
    }
    return result;
  }, [filters, sort]);

  const handleReset = () => { setFilters({ type: 'all', priceRange: 'all', capacity: 'all' }); setSort('recommended'); };

  const foundLabel = T.roomsPage.found[lang]?.(filteredRooms.length) ?? `${filteredRooms.length} ta xona`;

  return (
    <main>
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1590490360182-c33d955bc50c?w=1920)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary" />
        <div className="relative container-custom text-center z-10">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3 animate-fade-in-down">
            {t(T.roomsPage.tag)}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-4 animate-fade-in-up">
            {t(T.roomsPage.title1)} <span className="text-gradient-gold">{t(T.roomsPage.title2)}</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto animate-fade-in-up stagger-2">
            {t(T.roomsPage.subtitle)}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <RoomFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onSortChange={setSort}
            sort={sort}
            roomTypeOptions={roomTypeOptions}
          />
          <p className="text-text-muted text-sm mb-6">{foundLabel}</p>

          {filteredRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooms.map((room, i) => (
                <div key={room.id} className="animate-fade-in-up" style={{ animationDelay: `${i*0.08}s` }}>
                  <RoomCard room={room} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={FaBed}
              title={t(T.roomsPage.notFound)}
              description={t(T.roomsPage.notFoundDesc)}
              action={handleReset}
              actionLabel={t(T.roomsPage.clearFilters)}
            />
          )}
        </div>
      </section>
    </main>
  );
};

export default Rooms;
