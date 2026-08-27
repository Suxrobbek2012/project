import { Link } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import Button from '../common/Button';

const AboutHotel = () => {
  const highlights = [
    '15 yillik tajriba va an\'analar',
    '200+ hashamatli va zamonaviy xonalar',
    'Dunyoga mashhur oshpazlar va restoran',
    '24/7 professional xizmat ko\'rsatish',
    'Markaziy joylashuv — shaharga yaqin',
    'Milliy va xalqaro standartlar',
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative animate-fade-in-left">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
                alt="Grand Hotel South - Tashqi ko'rinish"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 md:right-6 glass rounded-xl p-5 animate-float">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center">
                  <span className="text-2xl font-bold text-accent">15</span>
                </div>
                <div>
                  <p className="text-text-primary font-semibold">Yillik</p>
                  <p className="text-text-muted text-sm">Tajriba</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="animate-fade-in-right">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
              Biz haqimizda
            </p>
            <h2 className="section-title text-text-primary mb-4">
              Hashamatli <span className="text-gradient-gold">Mehmonxona</span> Tajribasi
            </h2>
            <p className="text-text-secondary mb-6 leading-relaxed">
              Grand Hotel South 2009 yildan buyon mehmonlariga eng yuqori darajadagi xizmat 
              ko'rsatib kelmoqda. Bizning maqsadimiz — har bir mehmon o'zini uyidek his qilishi 
              va unutilmas dam olish tajribasiga ega bo'lishi.
            </p>
            <p className="text-text-secondary mb-8 leading-relaxed">
              Zamonaviy dizayn, an'anaviy mehmondo'stlik va professional xizmat — 
              bularning barchasi Grand Hotel South'da uyg'unlashgan.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <FaCheckCircle className="text-accent mt-0.5 flex-shrink-0 text-sm" />
                  <span className="text-sm text-text-secondary">{item}</span>
                </div>
              ))}
            </div>

            <Link to="/about">
              <Button icon={FaArrowRight} iconPosition="right">
                Batafsil ma'lumot
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHotel;
