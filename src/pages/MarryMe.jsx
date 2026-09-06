import { Link } from 'react-router-dom';
import { FaHeart, FaGem, FaWineGlass, FaCamera, FaMusic, FaPhone, FaArrowRight } from 'react-icons/fa';
import Button from '../components/common/Button';
import { useLang } from '../hooks/useLang';
import { translations as T } from '../i18n/translations';

const MarryMe = () => {
  const { t, lang } = useLang();

  const features = [
    { icon: FaGem,       title: { uz: 'Premium muhit',       ru: 'Премиум атмосфера',     en: 'Premium atmosphere'    }},
    { icon: FaWineGlass, title: { uz: 'Romantic kechki ovqat', ru: 'Романтический ужин',   en: 'Romantic dinner'       }},
    { icon: FaCamera,    title: { uz: 'Professional foto',   ru: 'Профессиональное фото', en: 'Professional photos'   }},
    { icon: FaMusic,     title: { uz: 'Musiqa va dekor',     ru: 'Музыка и декор',        en: 'Music and decoration'  }},
  ];

  return (
    <main>
      {/* Header */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&auto=format&fit=crop)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary" />
        <div className="relative container-custom text-center z-10 py-20">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass mb-6 animate-fade-in-down">
            <FaHeart className="text-rose-500 text-sm" />
            <span className="text-sm text-rose-500 font-medium tracking-wider uppercase">
              {t(T.marryMe.badge)}
            </span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="text-gradient-gold">{t(T.marryMe.title)}</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-4 animate-fade-in-up stagger-1">
            {t(T.marryMe.subtitle1)}
          </p>
          <p className="text-lg text-text-secondary/80 max-w-2xl mx-auto mb-8 animate-fade-in-up stagger-2">
            {t(T.marryMe.subtitle2)}
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title text-text-primary mb-4">
              {t(T.marryMe.featuresTitle)}
            </h2>
            <p className="section-subtitle mx-auto">
              {t(T.marryMe.featuresSubtitle)}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i}
                className="group p-6 rounded-2xl bg-surface border border-border hover:border-rose-500/30 transition-all duration-500 hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${i*0.1}s` }}>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-500/20 to-pink-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="text-xl text-rose-500" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary group-hover:text-rose-500 transition-colors">
                  {feature.title[lang] || feature.title.uz}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-title text-text-primary mb-6">
              {t(T.marryMe.descTitle)}
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed mb-6">
              {t(T.marryMe.descP1)}
            </p>
            <p className="text-text-secondary leading-relaxed mb-8">
              {t(T.marryMe.descP2)}
            </p>
            <div className="glass rounded-2xl p-8 inline-block">
              <p className="text-text-muted text-sm mb-3">{t(T.marryMe.contactLabel)}</p>
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
                <a href={`tel:${t(T.hero.phone1).replace(/\s/g, '')}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-rose-500/10 border border-rose-500/30 hover:bg-rose-500/20 transition-colors">
                  <FaPhone className="text-rose-500 text-sm" />
                  <span className="text-text-primary font-medium">{t(T.hero.phone1)}</span>
                </a>
                <a href={`tel:${t(T.hero.phone2).replace(/\s/g, '')}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-rose-500/10 border border-rose-500/30 hover:bg-rose-500/20 transition-colors">
                  <FaPhone className="text-rose-500 text-sm" />
                  <span className="text-text-primary font-medium">{t(T.hero.phone2)}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <div className="relative rounded-2xl overflow-hidden p-10 md:p-16 text-center">
            <div className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1920&auto=format&fit=crop)' }} />
            <div className="absolute inset-0 bg-primary/85" />
            <div className="relative z-10">
              <FaHeart className="text-rose-500 text-4xl mx-auto mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-primary mb-4">
                {t(T.marryMe.ctaTitle)}
              </h2>
              <p className="text-text-secondary max-w-xl mx-auto mb-8">
                {t(T.marryMe.ctaSubtitle)}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact">
                  <Button size="lg" icon={FaArrowRight} iconPosition="right">{t(T.marryMe.ctaBtn1)}</Button>
                </Link>
                <Link to="/rooms">
                  <Button variant="outline" size="lg">{t(T.marryMe.ctaBtn2)}</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MarryMe;
