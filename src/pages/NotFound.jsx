import { Link } from 'react-router-dom';
import { FaHome, FaBed, FaArrowLeft } from 'react-icons/fa';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';

const NotFound = () => {
  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen flex items-center justify-center">
        <div className="container-custom text-center py-20">
          {/* 404 Text */}
          <div className="relative mb-8">
            <p className="font-serif text-[150px] md:text-[200px] font-bold text-surface-light leading-none select-none">
              404
            </p>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <FaBed className="text-accent text-3xl" />
                </div>
              </div>
            </div>
          </div>

          <h1 className="font-serif text-3xl md:text-4xl font-bold text-text-primary mb-4 animate-fade-in-up">
            Sahifa Topilmadi
          </h1>
          <p className="text-text-secondary max-w-md mx-auto mb-10 animate-fade-in-up stagger-2">
            Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan. Bosh sahifaga qaytishingizni tavsiya qilamiz.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up stagger-3">
            <Link to="/">
              <Button size="lg" icon={FaHome} iconPosition="left">
                Bosh sahifa
              </Button>
            </Link>
            <Link to="/rooms">
              <Button variant="outline" size="lg" icon={FaBed} iconPosition="left">
                Xonalarni ko'rish
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default NotFound;
