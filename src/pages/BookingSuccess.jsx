import { useLocation, Link, useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaHome, FaBed, FaCalendarAlt, FaUsers, FaMoon, FaDownload } from 'react-icons/fa';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import { formatPrice } from '../utils/formatPrice';
import { formatDate } from '../utils/dateUtils';

const BookingSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  if (!booking) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-text-secondary mb-4">Bron ma'lumotlari topilmadi</p>
            <Button onClick={() => navigate('/')}>Bosh sahifaga qaytish</Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 min-h-screen flex items-center">
        <div className="container-custom max-w-2xl mx-auto">
          <div className="glass rounded-2xl p-8 md:p-12 text-center animate-scale-in">
            {/* Success Icon */}
            <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6 animate-pulse-gold">
              <FaCheckCircle className="text-5xl text-accent" />
            </div>

            <h1 className="font-serif text-3xl md:text-4xl font-bold text-text-primary mb-3">
              Bron Tasdiqlandi!
            </h1>
            <p className="text-text-secondary mb-2">
              Bron raqami:
            </p>
            <p className="text-accent font-bold text-xl mb-8 font-mono">{booking.id}</p>

            {/* Booking Details */}
            <div className="grid grid-cols-2 gap-4 mb-8 text-left">
              {[
                { icon: FaBed, label: 'Xona', value: booking.roomName },
                { icon: FaCalendarAlt, label: 'Kirish', value: formatDate(booking.checkIn) },
                { icon: FaCalendarAlt, label: 'Chiqish', value: formatDate(booking.checkOut) },
                { icon: FaMoon, label: 'Kechalar', value: `${booking.nights} kecha` },
                { icon: FaUsers, label: 'Mehmonlar', value: `${booking.adults + booking.children} kishi` },
                { icon: FaCheckCircle, label: 'Jami narx', value: formatPrice(booking.totalPrice) },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-border">
                  <item.icon className="text-accent mt-0.5 flex-shrink-0 text-sm" />
                  <div>
                    <p className="text-text-muted text-xs">{item.label}</p>
                    <p className="text-text-primary text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-text-muted text-sm mb-8">
              Bron tasdiqlash haqida email xabar yuborildi.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/">
                <Button icon={FaHome} iconPosition="left">
                  Bosh sahifa
                </Button>
              </Link>
              <Link to="/profile">
                <Button variant="outline" icon={FaCalendarAlt} iconPosition="left">
                  Bronlarim
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default BookingSuccess;
