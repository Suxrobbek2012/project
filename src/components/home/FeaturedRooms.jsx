import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { getFeaturedRooms } from '../../data/rooms';
import RoomCard from '../rooms/RoomCard';

const FeaturedRooms = () => {
  const featured = getFeaturedRooms();

  return (
    <section className="section-padding bg-[#F8F7F4]">
      <div className="container-custom">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="section-eyebrow mb-2">Featured Rooms</p>
            <h2 className="section-title">
              Our <span className="font-italic" style={{ color: '#B89B5E' }}>Best</span> Rooms
            </h2>
            <p className="section-subtitle mt-2">
              Discover comfortable and elegant rooms designed for an exceptional stay.
            </p>
          </div>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#B89B5E] hover:text-[#9A8048] transition-colors whitespace-nowrap group"
          >
            View All Rooms
            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((room, i) => (
            <div
              key={room.id}
              className="animate-fade-in-up h-full"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <RoomCard room={room} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedRooms;
