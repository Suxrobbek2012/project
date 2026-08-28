import { useState, useMemo } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import RoomCard from '../components/rooms/RoomCard';
import RoomFilters from '../components/rooms/RoomFilters';
import EmptyState from '../components/common/EmptyState';
import { CardSkeleton } from '../components/common/Loader';
import { rooms } from '../data/rooms';
import { FaBed } from 'react-icons/fa';

const Rooms = () => {
  const [filters, setFilters] = useState({ type: 'all', priceRange: 'all', capacity: 'all' });
  const [sort, setSort] = useState('recommended');
  const [loading] = useState(false);

  const handleFilterChange = (key, value) =>
    setFilters(prev => ({ ...prev, [key]: value }));

  const filteredRooms = useMemo(() => {
    let result = [...rooms];
    if (filters.type !== 'all') result = result.filter(r => r.type === filters.type);
    if (filters.priceRange !== 'all') {
      result = result.filter(r => {
        if (filters.priceRange === '500+') return r.price >= 500;
        const [min, max] = filters.priceRange.split('-').map(Number);
        return r.price >= min && r.price <= max;
      });
    }
    if (filters.capacity !== 'all') result = result.filter(r => r.capacity <= parseInt(filters.capacity));
    switch (sort) {
      case 'price-low':  result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating':     result.sort((a, b) => b.rating - a.rating); break;
      case 'size':       result.sort((a, b) => b.size - a.size); break;
      default:           result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return result;
  }, [filters, sort]);

  return (
    <>
      <Navbar />
      <main className="bg-[#F8F7F4]">

        {/* Page Header — light theme */}
        <div className="relative overflow-hidden" style={{ paddingTop: 96 }}>
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&q=80"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/30" />
          </div>
          <div className="relative container-custom py-16 text-left">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#CDB47A] mb-3 animate-fade-in-down">
              Our Rooms
            </p>
            <h1
              className="font-serif font-bold text-white mb-3 animate-fade-in-up"
              style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.15 }}
            >
              Find Your Perfect Room
            </h1>
            <p className="text-white/65 max-w-md animate-fade-in-up stagger-2" style={{ fontSize: '1rem' }}>
              From Standard to Presidential Suite — every room crafted for your comfort.
            </p>
          </div>
        </div>

        <div className="container-custom py-10 pb-20">
          {/* Filters */}
          <RoomFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onSortChange={setSort}
            sort={sort}
          />

          {/* Results count */}
          <p className="text-sm text-[#6B6B6B] mb-6">
            <span className="font-semibold text-[#171717]">{filteredRooms.length}</span> rooms found
          </p>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
            </div>
          ) : filteredRooms.length === 0 ? (
            <EmptyState
              icon={FaBed}
              title="No rooms found"
              description="Try adjusting your filters to find available rooms."
              action={() => setFilters({ type: 'all', priceRange: 'all', capacity: 'all' })}
              actionLabel="Clear filters"
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooms.map((room, i) => (
                <div key={room.id} className="animate-fade-in-up h-full" style={{ animationDelay: `${i * 0.07}s` }}>
                  <RoomCard room={room} />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Rooms;
