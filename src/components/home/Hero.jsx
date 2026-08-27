import { Link } from 'react-router-dom';
import { FaArrowRight, FaStar, FaShieldAlt, FaCrown } from 'react-icons/fa';
import Button from '../common/Button';
import BookingSearch from './BookingSearch';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920)',
        }}
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent" />

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative container-custom text-center z-10 pt-24 pb-32">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass mb-8 animate-fade-in-down">
          <FaCrown className="text-accent text-sm" />
          <span className="text-sm text-accent font-medium tracking-wider uppercase">
            Premium 5 yulduzli mehmonxona
          </span>
        </div>

        {/* Main Title */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 animate-fade-in-up text-balance">
          <span className="text-text-primary">Hashamatli</span>
          <br />
          <span className="text-gradient-gold">Dam Olish</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 animate-fade-in-up stagger-2">
          Grand Hotel South — sizning qulayligingiz va qoniqishingiz uchun yaratilgan.
          Eng yuqori darajadagi xizmat va unutilmas tajriba.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up stagger-3">
          <Link to="/rooms">
            <Button size="lg" icon={FaArrowRight} iconPosition="right">
              Xonalarni ko'rish
            </Button>
          </Link>
          <Link to="/about">
            <Button variant="outline" size="lg">
              Batafsil ma'lumot
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 animate-fade-in-up stagger-4">
          {[
            { icon: FaStar, value: '5.0', label: 'Reyting' },
            { icon: FaShieldAlt, value: '15+', label: 'Yillik tajriba' },
            { icon: FaCrown, value: '200+', label: 'Premium xonalar' },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <stat.icon className="text-accent" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                <p className="text-xs text-text-muted uppercase tracking-wider">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-accent/40 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-accent rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
