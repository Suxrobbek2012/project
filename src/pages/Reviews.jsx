import { FaStar, FaQuoteLeft, FaUserCircle } from 'react-icons/fa';
import { useLang } from '../hooks/useLang';

const Reviews = () => {
  const { lang } = useLang();

  const reviews = [
    {
      name: 'Olim Rahimov',
      country: { uz: "O'zbekiston", ru: 'Узбекистан', en: 'Uzbekistan' },
      rating: 5,
      date: '2024-01-15',
      comment: {
        uz: "Juda zo'r mehmonxona! Xonalar toza, xodimlar samimiy va professional. Nonushta juda mazali edi. Albatta qaytib kelaman.",
        ru: 'Отличный отель! Номера чистые, персонал приветливый и профессиональный. Завтрак был очень вкусный. Обязательно вернусь.',
        en: 'Excellent hotel! Rooms are clean, staff is friendly and professional. Breakfast was delicious. Will definitely return.',
      },
      image: '/img/reviewphoto1.png',
    },
    {
      name: 'Anna Petrova',
      country: { uz: 'Rossiya', ru: 'Россия', en: 'Russia' },
      rating: 5,
      date: '2024-02-20',
      comment: {
        uz: "Joylashuv ajoyib - aeroportga yaqin. Xonalar zamonaviy va qulay. Restoran taomlar a'lo darajada. Tavsiya qilaman!",
        ru: 'Расположение отличное - близко к аэропорту. Номера современные и удобные. Еда в ресторане на высшем уровне. Рекомендую!',
        en: 'Location is excellent - close to the airport. Rooms are modern and comfortable. Restaurant food is top-notch. Highly recommend!',
      },
      image: '/img/reviewphoto2.png',
    },
    {
      name: 'John Smith',
      country: { uz: 'AQSH', ru: 'США', en: 'USA' },
      rating: 5,
      date: '2024-03-10',
      comment: {
        uz: "Biznes safari uchun ajoyib tanlov. Wi-Fi tez, xona katta va ishga qulay. Parking bepul - bu ajoyib!",
        ru: 'Отличный выбор для командировки. Wi-Fi быстрый, номер большой и удобный для работы. Парковка бесплатная - это великолепно!',
        en: 'Great choice for business trip. Wi-Fi is fast, room is spacious and good for work. Free parking is wonderful!',
      },
      image: '/img/reviewphoto3.png',
    },
    {
      name: 'Dilshod Karimov',
      country: { uz: "O'zbekiston", ru: 'Узбекистан', en: 'Uzbekistan' },
      rating: 5,
      date: '2024-03-25',
      comment: {
        uz: "Oilaviy dam olish uchun to'g'ri joy. Bolalar uchun ham qulay. Fitnes markaz va basseyn ajoyib. Yana kelamiz!",
        ru: 'Идеальное место для семейного отдыха. Удобно и для детей. Фитнес-центр и бассейн отличные. Приедем еще!',
        en: 'Perfect place for family vacation. Convenient for children too. Fitness center and pool are great. Will come again!',
      },
      image: null,
    },
    {
      name: 'Elena Ivanova',
      country: { uz: 'Rossiya', ru: 'Россия', en: 'Russia' },
      rating: 5,
      date: '2024-04-05',
      comment: {
        uz: "Xizmat a'lo darajada! Barcha so'rovlarim tez bajarildi. Xonaning tozaligi mukammal. Spa xizmatlari ajoyib edi.",
        ru: 'Сервис на высоте! Все мои запросы были быстро выполнены. Чистота номера безупречная. Spa-услуги были замечательными.',
        en: 'Service is excellent! All my requests were quickly fulfilled. Room cleanliness is impeccable. Spa services were amazing.',
      },
      image: null,
    },
    {
      name: 'Ali Mahmudov',
      country: { uz: "O'zbekiston", ru: 'Узбекистан', en: 'Uzbekistan' },
      rating: 5,
      date: '2024-04-15',
      comment: {
        uz: "Narx va sifat munosabati ajoyib. Transfer xizmati juda qulay bo'ldi. Mehmonxona markazga yaqin joylashgan.",
        ru: 'Отличное соотношение цены и качества. Трансфер был очень удобным. Отель удобно расположен близко к центру.',
        en: 'Great value for money. Transfer service was very convenient. Hotel is conveniently located close to the center.',
      },
      image: null,
    },
  ];

  const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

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
            {lang === 'uz' ? 'Sharhlar' : lang === 'ru' ? 'Отзывы' : 'Reviews'}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in-up">
            Mehmonlar <span className="text-gradient-gold">Fikrlari</span>
          </h1>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-accent text-2xl" />
              ))}
            </div>
            <span className="text-white text-xl font-bold">{avgRating.toFixed(1)}</span>
            <span className="text-white/60">({reviews.length} {lang === 'uz' ? 'sharh' : lang === 'ru' ? 'отзыва' : 'reviews'})</span>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <div
                key={i}
                className="group flex flex-col p-6 rounded-2xl bg-surface border-2 border-accent/30 hover:border-accent transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/20 animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {review.image ? (
                      <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0 border-2 border-accent/50" />
                    ) : (
                      <FaUserCircle className="text-5xl text-accent/70 flex-shrink-0" />
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-text-primary text-base truncate">{review.name}</h3>
                      <p className="text-xs text-accent/80 truncate">{review.country[lang] || review.country.uz}</p>
                    </div>
                  </div>
                  <FaQuoteLeft className="text-2xl text-accent/30 flex-shrink-0 ml-2" />
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} className="text-accent text-base" />
                  ))}
                </div>

                <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-1">
                  {review.comment[lang] || review.comment.uz}
                </p>

                <p className="text-xs text-accent/60 font-semibold border-t border-accent/20 pt-3">
                  {new Date(review.date).toLocaleDateString(lang === 'uz' ? 'uz-UZ' : lang === 'ru' ? 'ru-RU' : 'en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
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
            Tajribangizni <span className="text-gradient-gold">Ulashing</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto mb-8">
            {lang === 'uz' 
              ? "Mehmonxonamizda qolganingizdan mamnun bo'lsangiz, fikringizni ulashing!"
              : lang === 'ru'
              ? 'Если вы остались довольны пребыванием в нашем отеле, поделитесь своим мнением!'
              : 'If you enjoyed your stay at our hotel, share your opinion!'}
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 text-sm font-semibold bg-gradient-to-r from-accent-dark via-accent to-accent-light text-primary-dark rounded-xl hover:shadow-lg hover:shadow-accent/20 transition-all active:scale-95"
          >
            {lang === 'uz' ? 'Sharh qoldirish' : lang === 'ru' ? 'Оставить отзыв' : 'Leave a review'}
          </a>
        </div>
      </section>
    </main>
  );
};

export default Reviews;
