import Hero from '../components/home/Hero';
import BookingSearch from '../components/home/BookingSearch';
import FeaturedRooms from '../components/home/FeaturedRooms';
import Services from '../components/home/Services';
import AboutHotel from '../components/home/AboutHotel';
import Testimonials from '../components/home/Testimonials';
import GalleryPreview from '../components/home/GalleryPreview';

const Home = () => {
  return (
    <main>
      <Hero />
      <BookingSearch />
      <FeaturedRooms />
      <Services />
      <AboutHotel />
      <GalleryPreview />
      <Testimonials />
    </main>
  );
};

export default Home;
