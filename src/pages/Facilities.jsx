import { FaWifi, FaParking, FaUtensils, FaDumbbell, FaCar, FaConciergeBell, FaCoffee, FaLanguage, FaShieldAlt, FaTshirt, FaUsers, FaBuilding, FaSwimmingPool, FaSpa } from 'react-icons/fa';
import { useLang } from '../hooks/useLang';
import { translations as T } from '../i18n/translations';

const Facilities = () => {
  const { t, lang } = useLang();

  const facilities = [
    {
      icon: FaConciergeBell,
      title: { uz: 'Qabul xizmati', ru: 'Служба приема', en: 'Reception service' },
      desc: { uz: 'Professional qabul xizmati 24/7', ru: 'Профессиональная служба приема 24/7', en: 'Professional reception service 24/7' },
      gradient: 'from-amber-500/20 to-yellow-500/20',
    },
    {
      icon: FaUtensils,
      title: { uz: 'Restoran', ru: 'Ресторан', en: 'Restaurant' },
      desc: { uz: 'Milliy va xalqaro oshxona', ru: 'Национальная и международная кухня', en: 'National and international cuisine' },
      gradient: 'from-orange-500/20 to-amber-500/20',
    },
    {
      icon: FaConciergeBell,
      title: { uz: 'Xona xizmati', ru: 'Обслуживание номеров', en: 'Room service' },
      desc: { uz: '24 soatlik xona xizmati', ru: 'Круглосуточное обслуживание', en: '24-hour room service' },
      gradient: 'from-purple-500/20 to-pink-500/20',
    },
    {
      icon: FaCoffee,
      title: { uz: 'Kofe breyk', ru: 'Кофе-брейк', en: 'Coffee break' },
      desc: { uz: 'Professional kofe breyk xizmati', ru: 'Профессиональный кофе-брейк', en: 'Professional coffee break service' },
      gradient: 'from-brown-500/20 to-amber-500/20',
    },
    {
      icon: FaLanguage,
      title: { uz: 'Tarjimon', ru: 'Переводчик', en: 'Travel Translator' },
      desc: { uz: 'Professional tarjimon xizmati', ru: 'Профессиональный переводчик', en: 'Professional translator service' },
      gradient: 'from-indigo-500/20 to-blue-500/20',
    },
    {
      icon: FaParking,
      title: { uz: 'Parking 24/7', ru: 'Парковка 24/7', en: 'Parking 24/7' },
      desc: { uz: 'Xavfsiz va bepul parking', ru: 'Безопасная бесплатная парковка', en: 'Safe and free parking' },
      gradient: 'from-emerald-500/20 to-green-500/20',
    },
    {
      icon: FaCar,
      title: { uz: 'Transfer', ru: 'Трансфер', en: 'Transfer' },
      desc: { uz: 'Aeroport va vokzal transferi', ru: 'Трансфер из аэропорта и вокзала', en: 'Airport and station transfer' },
      gradient: 'from-violet-500/20 to-purple-500/20',
    },
    {
      icon: FaShieldAlt,
      title: { uz: 'Xavfsizlik', ru: 'Охрана', en: 'Security' },
      desc: { uz: '24/7 professional xavfsizlik', ru: 'Профессиональная охрана 24/7', en: 'Professional 24/7 security' },
      gradient: 'from-red-500/20 to-rose-500/20',
    },
    {
      icon: FaTshirt,
      title: { uz: 'Kir yuvish', ru: 'Прачечная', en: 'Laundry service' },
      desc: { uz: 'Tezkor kir yuvish xizmati', ru: 'Быстрая стирка', en: 'Fast laundry service' },
      gradient: 'from-cyan-500/20 to-blue-500/20',
    },
    {
      icon: FaWifi,
      title: { uz: 'Bepul Wi-Fi', ru: 'Бесплатный Wi-Fi', en: 'Free Wi-Fi' },
      desc: { uz: 'Tezkor internet barcha xonalarda', ru: 'Быстрый интернет во всех номерах', en: 'Fast internet in all rooms' },
      gradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      icon: FaUsers,
      title: { uz: 'Oilaviy xona', ru: 'Семейный номер', en: 'Family Room' },
      desc: { uz: 'Keng oilaviy xonalar', ru: 'Просторные семейные номера', en: 'Spacious family rooms' },
      gradient: 'from-pink-500/20 to-rose-500/20',
    },
    {
      icon: FaUtensils,
      title: { uz: 'Nonushta', ru: 'Завтрак', en: 'Breakfast' },
      desc: { uz: 'Buffet nonushta 08:00-10:00', ru: 'Шведский стол 08:00-10:00', en: 'Buffet breakfast 08:00-10:00' },
      gradient: 'from-yellow-500/20 to-orange-500/20',
    },
    {
      icon: FaBuilding,
      title: { uz: 'Terrasa', ru: 'Терраса', en: 'Terrace' },
      desc: { uz: "Ochiq terrasa dam olish uchun", ru: 'Открытая терраса для отдыха', en: 'Open terrace for relaxation' },
      gradient: 'from-teal-500/20 to-green-500/20',
    },
    {
      icon: FaDumbbell,
      title: { uz: 'Fitnes markaz', ru: 'Фитнес-центр', en: 'Fitness center' },
      desc: { uz: 'Zamonaviy sport zali', ru: 'Современный тренажерный зал', en: 'Modern gym' },
      gradient: 'from-red-500/20 to-orange-500/20',
    },
    {
      icon: FaSwimmingPool,
      title: { uz: 'Basseyn', ru: 'Бассейн', en: 'Swimming Pool' },
      desc: { uz: 'Ichki va tashqi basseynlar', ru: 'Крытые и открытые бассейны', en: 'Indoor and outdoor pools' },
      gradient: 'from-sky-500/20 to-blue-500/20',
    },
    {
      icon: FaSpa,
      title: { uz: 'Spa & Wellness', ru: 'Spa & Велнес', en: 'Spa & Wellness' },
      desc: { uz: 'Massaj va sauna xizmatlari', ru: 'Массаж и сауна', en: 'Massage and sauna services' },
      gradient: 'from-pink-500/20 to-rose-500/20',
    },
  ];

  return (
    <main>
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom text-center z-10">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3 animate-fade-in-down">
            {t(T.nav.facilities)}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in-up">
            Bizning <span className="text-gradient-gold">Qulayliklar</span>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto animate-fade-in-up stagger-2">
            Har kuni mehmonlarimizga yaratilgan qulaylik va xizmatlarni taqdim etamiz
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl animate-fade-in-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${facility.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <facility.icon className="text-xl text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
                  {facility.title[lang] || facility.title.uz}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {facility.desc[lang] || facility.desc.uz}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-surface/30">
        <div className="container-custom text-center">
          <h2 className="section-title text-text-primary mb-4">
            Hoziroq <span className="text-gradient-gold">Bron qiling</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto mb-8">
            Barcha qulayliklardan bahramand bo'lish uchun xonangizni bugun bron qiling
          </p>
          <a
            href="/rooms"
            className="inline-block px-8 py-4 text-sm font-semibold bg-gradient-to-r from-accent-dark via-accent to-accent-light text-primary-dark rounded-xl hover:shadow-lg hover:shadow-accent/20 transition-all active:scale-95"
          >
            Xonalarni ko'rish
          </a>
        </div>
      </section>
    </main>
  );
};

export default Facilities;
