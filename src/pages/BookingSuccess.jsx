// This page will be implemented by NUR (booking logic)
import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';
import Button from '../components/common/Button';

const BookingSuccess = () => {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-md w-full text-center animate-fade-in-up">
        <div className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
          <FaCheckCircle className="text-success text-5xl" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-text-primary mb-3">
          Bron muvaffaqiyatli!
        </h1>
        <p className="text-text-secondary mb-8">
          Sizning bronlash so'rovingiz qabul qilindi. Tasdiqlash email orqali yuboriladi.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/">
            <Button>Bosh sahifaga</Button>
          </Link>
          <Link to="/profile">
            <Button variant="outline">Profilga o'tish</Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default BookingSuccess;
