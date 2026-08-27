import { useState, useMemo } from 'react';
import { rooms } from '../data/rooms';
import RoomCard from '../components/rooms/RoomCard';
import RoomFilters from '../components/rooms/RoomFilters';
import EmptyState from '../components/common/EmptyState';
import { FaBed } from 'react-icons/fa';

const Rooms = () => {
  const [filters, setFilters] = useState({
    type: 'all',
    priceRange: 'all',
    capacity: 'all',
  });
  const [sort, setSort] = useState('recommended');

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredRooms = useMemo(() => {
    let result = [...rooms];

    // Type filter
    if (filters.type !== 'all') {
      result = result.filter(room => room.type === filters.type);
    }

    // Price filter
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      if (filters.priceRange.includes('+')) {
        const minPrice = parseInt(filters.priceRange);
        result = result.filter(room => room.price >= minPrice);
      } else {
        result = result.filter(room => room.price >= min && room.price <= max);
      }
    }

    // Capacity filter
    if (filters.capacity !== 'all') {
      const maxCapacity = parseInt(filters.capacity);
      result = result.filter(room => room.capacity <= maxCapacity);
    }

    // Sorting
    switch (sort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'size':
        result.sort((a, b) => b.size - a.size);
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [filters, sort]);

  const handleResetFilters = () => {
    setFilters({ type: 'all', priceRange: 'all', capacity: 'all' });
    setSort('recommended');
  };

  return (
    <main>
      {/* Page Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1590490360182-c33d955bc50c?w=1920)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary" />
        <div className="relative container-custom text-center z-10">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3 animate-fade-in-down">
            Grand Hotel South
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-4 animate-fade-in-up">
            Bizning <span className="text-gradient-gold">Xonalar</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto animate-fade-in-up stagger-2">
            Har bir did va byudjetga mos hashamatli xonalar. O'zingizga eng mos xonani tanlang.
          </p>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <RoomFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onSortChange={setSort}
            sort={sort}
          />

          {/* Results count */}
          <p className="text-text-muted text-sm mb-6">
            {filteredRooms.length} ta xona topildi
          </p>

          {filteredRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooms.map((room, index) => (
                <div
                  key={room.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <RoomCard room={room} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={FaBed}
              title="Xona topilmadi"
              description="Tanlangan filtrlarga mos xona yo'q. Iltimos, filtrlarni o'zgartiring."
              action={handleResetFilters}
              actionLabel="Filtrlarni tozalash"
            />
          )}
        </div>
      </section>
    </main>
  );
};

export default Rooms;
