import { Link } from 'react-router-dom';
import { FaArrowRight, FaStar, FaShieldAlt, FaCrown, FaMapMarkerAlt } from 'react-icons/fa';
import Button from '../common/Button';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const Hero = () => {
  const { t } = useLang();

  const stats = [
    { icon: FaStar,      value: '5.0',  label: t(T.hero.rating)     },
    { icon: FaShieldAlt, value: '15+',  label: t(T.hero.experience) },
    { icon: FaCrown,     value: '200+', label: t(T.hero.rooms)      },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&auto=format&fit=crop)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/75 via-primary/55 to-primary" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent" />
      <div className="absolute top-20 right-20 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-accent/3 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full container-custom flex flex-col items-center text-center pt-28 pb-36">

        {/* Location */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6 animate-fade-in-down">
          <FaMapMarkerAlt className="text-accent text-xs flex-shrink-0" />
          <span className="text-sm text-white/85 font-medium tracking-wide">{t(T.hero.location)}</span>
        </div>

        {/* Title */}
        <h1 className="font-serif font-bold leading-none mb-4 animate-fade-in-up">
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white drop-shadow-lg">
            {t(T.hero.title1)}
          </span>
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gradient-gold mt-1">
            {t(T.hero.title2)}
          </span>
        </h1>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass mb-6 animate-fade-in-down stagger-1">
          <FaCrown className="text-accent text-sm flex-shrink-0" />
          <span className="text-sm text-accent font-medium tracking-wider uppercase">{t(T.hero.badge)}</span>
        </div>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-white/70 max-w-xl mx-auto mb-10 animate-fade-in-up stagger-2 leading-relaxed">
          {t(T.hero.subtitle)}
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up stagger-3">
          <Link to="/rooms">
            <Button size="lg" icon={FaArrowRight} iconPosition="right">{t(T.hero.seeRooms)}</Button>
          </Link>
          <Link to="/about">
            <Button variant="outline" size="lg">{t(T.hero.learnMore)}</Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 animate-fade-in-up stagger-4">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-accent/15 border border-accent/20 flex items-center justify-center flex-shrink-0">
                <stat.icon className="text-accent" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-white leading-none">{stat.value}</p>
                <p className="text-xs text-white/50 uppercase tracking-wider mt-0.5">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-accent/40 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-accent rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
