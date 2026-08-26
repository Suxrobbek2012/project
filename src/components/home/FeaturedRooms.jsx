import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { getFeaturedRooms } from '../../data/rooms';
import RoomCard from '../rooms/RoomCard';

const FeaturedRooms = () => {
  const featuredRooms = getFeaturedRooms();

  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
              Tanlangan xonalar
            </p>
            <h2 className="section-title text-text-primary">
              Eng <span className="text-gradient-gold">Yaxshi</span> Xonalar
            </h2>
            <p className="section-subtitle">
              Eng mashhur va yuqori baholangan xonalarimiz bilan tanishing
            </p>
          </div>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all duration-300 font-medium"
          >
            Barcha xonalar
            <FaArrowRight className="text-sm" />
          </Link>
        </div>

        {/* Room Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRooms.map((room, index) => (
            <div
              key={room.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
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
