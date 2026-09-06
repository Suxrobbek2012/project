import Hero from '../components/home/Hero';
import BookingSearch from '../components/home/BookingSearch';
import AboutHotel from '../components/home/AboutHotel';
import Services from '../components/home/Services';
import FeaturedRooms from '../components/home/FeaturedRooms';
import Testimonials from '../components/home/Testimonials';

const Home = () => {
  return (
    <main>
      <BookingSearch />
      <Hero />
      <AboutHotel />
      <Services />
      <FeaturedRooms />
      <Testimonials />
    </main>
  );
};

export default Home;
