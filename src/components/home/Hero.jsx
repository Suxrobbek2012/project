import { Link } from 'react-router-dom';
import { FaArrowRight, FaShieldAlt, FaCrown, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import Button from '../common/Button';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';
import HeroSlider from './HeroSlider';

const Hero = () => {
  const { t } = useLang();

  const stats = [
    { icon: FaShieldAlt, value: '7+',  label: t(T.hero.experience) },
    { icon: FaCrown,     value: '30+', label: t(T.hero.rooms)      },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background with Slider */}
      <HeroSlider />
      {/* Qorong'i overlay - ko'k emas, faqat engil qorong'ilik */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
      {/* Gold blur effects */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-accent/8 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full container-custom flex flex-col items-center text-center pt-28 pb-36">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/20 backdrop-blur-md border-2 border-accent mb-4 animate-fade-in-down shadow-lg shadow-accent/20">
          <FaCrown className="text-accent text-sm flex-shrink-0" />
          <span className="text-sm text-accent font-bold tracking-wider uppercase">{t(T.hero.badge)}</span>
        </div>

        {/* Title */}
        <h1 className="font-serif font-bold leading-none mb-6 animate-fade-in-up">
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white drop-shadow-lg">
            {t(T.hero.title1)}
          </span>
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gradient-gold mt-1">
            {t(T.hero.title2)}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-8 animate-fade-in-up stagger-1 leading-relaxed">
          {t(T.hero.subtitle)}
        </p>

        {/* Address & Phone */}
        <div className="flex flex-col gap-3 mb-8 animate-fade-in-up stagger-2">
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent/15 backdrop-blur-md border-2 border-accent/50 shadow-lg shadow-accent/10">
            <FaMapMarkerAlt className="text-accent text-sm flex-shrink-0" />
            <span className="text-sm text-white font-semibold">{t(T.hero.address)}</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 items-center justify-center">
            <a href={`tel:${t(T.hero.phone1)}`} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent/15 backdrop-blur-md border-2 border-accent/50 hover:bg-accent/25 hover:border-accent transition-all shadow-lg shadow-accent/10">
              <FaPhone className="text-accent text-sm flex-shrink-0" />
              <span className="text-sm text-white font-semibold">{t(T.hero.phone1)}</span>
            </a>
            <a href={`tel:${t(T.hero.phone2)}`} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent/15 backdrop-blur-md border-2 border-accent/50 hover:bg-accent/25 hover:border-accent transition-all shadow-lg shadow-accent/10">
              <FaPhone className="text-accent text-sm flex-shrink-0" />
              <span className="text-sm text-white font-semibold">{t(T.hero.phone2)}</span>
            </a>
          </div>
        </div>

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
            <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-accent/10 border-2 border-accent/40 backdrop-blur-md shadow-lg shadow-accent/10">
              <div className="w-12 h-12 rounded-xl bg-accent/25 border-2 border-accent flex items-center justify-center flex-shrink-0">
                <stat.icon className="text-accent text-lg" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-accent leading-none">{stat.value}</p>
                <p className="text-xs text-white/80 uppercase tracking-wider mt-0.5 font-semibold">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-accent flex items-start justify-center pt-2 shadow-lg shadow-accent/20">
          <div className="w-1.5 h-3 bg-accent rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
