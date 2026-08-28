import { Link } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import Button from '../common/Button';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const AboutHotel = () => {
  const { t } = useLang();

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Image */}
          <div className="relative animate-fade-in-left">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop"
                alt="South Hotel Tashkent"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 md:right-6 glass rounded-xl p-5 animate-float">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center">
                  <span className="text-2xl font-bold text-accent">15</span>
                </div>
                <div>
                  <p className="text-text-primary font-semibold">{t(T.aboutSection.years)}</p>
                  <p className="text-text-muted text-sm">{t(T.aboutSection.experience)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="animate-fade-in-right">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">{t(T.aboutSection.tag)}</p>
            <h2 className="section-title text-text-primary mb-4">
              {t(T.aboutSection.title1)}{' '}
              <span className="text-gradient-gold">{t(T.aboutSection.title2)}</span>{' '}
              {t(T.aboutSection.title3)}
            </h2>
            <p className="text-text-secondary mb-6 leading-relaxed">{t(T.aboutSection.p1)}</p>
            <p className="text-text-secondary mb-8 leading-relaxed">{t(T.aboutSection.p2)}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {T.aboutSection.h.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <FaCheckCircle className="text-accent mt-0.5 flex-shrink-0 text-sm" />
                  <span className="text-sm text-text-secondary">{t(item)}</span>
                </div>
              ))}
            </div>

            <Link to="/about">
              <Button icon={FaArrowRight} iconPosition="right">{t(T.aboutSection.learnMore)}</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHotel;
