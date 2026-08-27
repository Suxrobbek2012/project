// This page will be implemented by NUR (booking logic)
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const Booking = () => {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-lg w-full glass rounded-2xl p-8 animate-fade-in-up">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-text-primary mb-2">Bron qilish</h1>
          <p className="text-text-secondary text-sm">
            Xona bronlash jarayoni
          </p>
        </div>
        <p className="text-text-muted text-center text-sm py-8">
          Bu sahifa NUR tomonidan implement qilinadi.
        </p>
        <div className="text-center">
          <Link to="/rooms">
            <Button variant="outline">Xonalarga qaytish</Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Booking;
