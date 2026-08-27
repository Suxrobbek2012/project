import { Link } from 'react-router-dom';
import { FaHome, FaArrowRight } from 'react-icons/fa';
import Button from '../components/common/Button';

const NotFound = () => {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-lg animate-fade-in-up">
        {/* 404 Number */}
        <div className="mb-8">
          <h1 className="text-8xl sm:text-9xl font-serif font-bold text-gradient-gold leading-none">
            404
          </h1>
        </div>

        {/* Message */}
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-primary mb-4">
          Sahifa topilmadi
        </h2>
        <p className="text-text-secondary mb-8 leading-relaxed">
          Kechirasiz, siz qidirayotgan sahifa mavjud emas yoki boshqa joyga ko'chirilgan.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/">
            <Button icon={FaHome}>
              Bosh sahifaga
            </Button>
          </Link>
          <Link to="/rooms">
            <Button variant="outline" icon={FaArrowRight} iconPosition="right">
              Xonalarni ko'rish
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
