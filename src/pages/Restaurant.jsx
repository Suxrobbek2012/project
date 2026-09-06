import { FaClock, FaUtensils, FaWineGlass, FaCoffee, FaMapMarkerAlt } from 'react-icons/fa';
import { useLang } from '../hooks/useLang';

const Restaurant = () => {
  const { lang } = useLang();

  const restaurantInfo = {
    uz: {
      title: 'Restoran & Bar',
      subtitle: 'Nonushta, tushlik, kechki ovqat va bar muhiti',
      description: 'Mahalliy va xalqaro oshxona, qulay o\'rindiqlar, milliy va riadglar, xona xizmati mavjud.',
      hours: 'Ish vaqti: 08:00 — 23:00',
      breakfast: 'Nonushta vaqti: 08:00 — 10:00',
      location: 'Joylashuv: 1-qavat',
    },
    ru: {
      title: 'Ресторан & Бар',
      subtitle: 'Завтрак, обед, ужин и барная атмосфера',
      description: 'Местная и международная кухня, удобные места, национальные и рядовые, обслуживание номеров доступно.',
      hours: 'Часы работы: 08:00 — 23:00',
      breakfast: 'Время завтрака: 08:00 — 10:00',
      location: 'Расположение: 1-й этаж',
    },
    en: {
      title: 'Restaurant & Bar',
      subtitle: 'Breakfast, lunch, dinner and bar atmosphere',
      description: 'Local and international cuisine, comfortable seating, national and ordinary, room service available.',
      hours: 'Working hours: 08:00 — 23:00',
      breakfast: 'Breakfast time: 08:00 — 10:00',
      location: 'Location: 1st floor',
    },
  };

  const barInfo = {
    uz: {
      title: 'Bar',
      description: 'Salqin ichimliklar, yangi sijilgan sharbatlar, yengil gazetlar, qahva va choy tanaffusi.',
      services: ['Salqin ichimliklar', 'Sharbatlar', 'Shirinliklar va desertlar', 'Premium qahva va choy'],
    },
    ru: {
      title: 'Бар',
      description: 'Освежающие напитки, свежевыжатые соки, легкие закуски, кофе и чай.',
      services: ['Освежающие напитки', 'Соки', 'Сладости и десерты', 'Премиум кофе и чай'],
    },
    en: {
      title: 'Bar',
      description: 'Refreshing drinks, freshly squeezed juices, light snacks, coffee and tea.',
      services: ['Refreshing drinks', 'Juices', 'Sweets and desserts', 'Premium coffee and tea'],
    },
  };

  const content = restaurantInfo[lang] || restaurantInfo.uz;
  const barContent = barInfo[lang] || barInfo.uz;

  return (
    <main>
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/img/restarant1.JPG)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary" />
        <div className="relative container-custom text-center z-10">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3 animate-fade-in-down">
            Restoran & Bar
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in-up">
            {content.title}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto animate-fade-in-up stagger-2">
            {content.subtitle}
          </p>
        </div>
      </section>

      {/* Restaurant Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Images */}
            <div className="grid grid-cols-2 gap-4 animate-fade-in-left">
              <img src="/img/restarant2.JPG" alt="Restaurant" className="rounded-2xl object-cover h-64 w-full hover:scale-105 transition-transform duration-300" />
              <img src="/img/restarant3.JPG" alt="Restaurant" className="rounded-2xl object-cover h-64 w-full hover:scale-105 transition-transform duration-300" />
              <img src="/img/restarant4.JPG" alt="Restaurant" className="rounded-2xl object-cover h-64 w-full hover:scale-105 transition-transform duration-300 col-span-2" />
            </div>

            {/* Info */}
            <div className="animate-fade-in-right">
              <h2 className="section-title text-text-primary mb-4">
                <span className="text-gradient-gold">Restoran</span>
              </h2>
              <p className="text-text-secondary mb-6 leading-relaxed">
                {content.description}
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-border">
                  <FaClock className="text-accent text-xl flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-text-primary mb-1">{content.hours}</p>
                    <p className="text-sm text-text-secondary">{content.breakfast}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-border">
                  <FaMapMarkerAlt className="text-accent text-xl flex-shrink-0 mt-1" />
                  <p className="font-semibold text-text-primary">{content.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bar Section */}
      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Info */}
            <div className="animate-fade-in-left lg:order-1">
              <h2 className="section-title text-text-primary mb-4">
                <span className="text-gradient-gold">{barContent.title}</span>
              </h2>
              <p className="text-text-secondary mb-6 leading-relaxed">
                {barContent.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {barContent.services.map((service, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-sm text-text-secondary">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Images */}
            <div className="grid grid-cols-2 gap-4 animate-fade-in-right lg:order-2">
              <img src="/img/bar2.PNG" alt="Bar" className="rounded-2xl object-cover h-64 w-full hover:scale-105 transition-transform duration-300" />
              <img src="/img/restarant7.jpg" alt="Bar" className="rounded-2xl object-cover h-64 w-full hover:scale-105 transition-transform duration-300" />
              <img src="/img/restarant8.jpg" alt="Bar" className="rounded-2xl object-cover h-64 w-full hover:scale-105 transition-transform duration-300 col-span-2" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <h2 className="section-title text-text-primary mb-4">
            Stolni <span className="text-gradient-gold">band qiling</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto mb-8">
            Restoran va barda joy band qilish uchun biz bilan bog'laning
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 text-sm font-semibold bg-gradient-to-r from-accent-dark via-accent to-accent-light text-primary-dark rounded-xl hover:shadow-lg hover:shadow-accent/20 transition-all active:scale-95"
          >
            Bog'lanish
          </a>
        </div>
      </section>
    </main>
  );
};

export default Restaurant;
