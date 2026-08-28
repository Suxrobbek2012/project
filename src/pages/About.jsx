import { Link } from 'react-router-dom';
import { FaCheckCircle, FaStar, FaShieldAlt, FaCrown, FaUsers, FaHeart, FaArrowRight } from 'react-icons/fa';
import Button from '../components/common/Button';
import { useLang } from '../hooks/useLang';
import { translations as T } from '../i18n/translations';

const teamImages = [
  'https://randomuser.me/api/portraits/men/46.jpg',
  'https://randomuser.me/api/portraits/women/32.jpg',
  'https://randomuser.me/api/portraits/men/62.jpg',
];

const About = () => {
  const { t } = useLang();

  const stats = [
    { icon: FaStar,      value: '5.0',    label: t(T.aboutPage.statsRating) },
    { icon: FaShieldAlt, value: '15+',    label: t(T.aboutPage.statsExp)    },
    { icon: FaCrown,     value: '200+',   label: t(T.aboutPage.statsRooms)  },
    { icon: FaUsers,     value: '50,000+',label: t(T.aboutPage.statsGuests) },
  ];

  return (
    <main>
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&auto=format&fit=crop)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary" />
        <div className="relative container-custom text-center z-10">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3 animate-fade-in-down">
            {t(T.aboutPage.tag)}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-4 animate-fade-in-up">
            {t(T.aboutPage.title1)} <span className="text-gradient-gold">{t(T.aboutPage.title2)}</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto animate-fade-in-up stagger-2">
            {t(T.aboutPage.subtitle)}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-left">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&auto=format&fit=crop"
                    alt="South Hotel Tashkent"
                    className="w-full h-[450px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 glass rounded-xl p-5 animate-float hidden md:block">
                  <div className="flex items-center gap-3">
                    <FaHeart className="text-accent text-2xl" />
                    <div>
                      <p className="text-text-primary font-bold text-lg">50,000+</p>
                      <p className="text-text-muted text-sm">{t(T.aboutPage.statsGuests)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-fade-in-right">
              <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
                {t(T.aboutPage.ourStoryTag)}
              </p>
              <h2 className="section-title text-text-primary mb-4">
                {t(T.aboutPage.storyTitle1)} <span className="text-gradient-gold">{t(T.aboutPage.storyTitle2)}</span>
              </h2>
              <p className="text-text-secondary mb-4 leading-relaxed">{t(T.aboutPage.storyP1)}</p>
              <p className="text-text-secondary mb-6 leading-relaxed">{t(T.aboutPage.storyP2)}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {T.aboutPage.highlights.map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <FaCheckCircle className="text-accent mt-0.5 flex-shrink-0 text-sm" />
                    <span className="text-sm text-text-secondary">{t(item)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-surface/30">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i}
                className="text-center p-6 rounded-2xl border border-border hover:border-accent/30 transition-all animate-fade-in-up"
                style={{ animationDelay: `${i*0.1}s` }}>
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <s.icon className="text-accent text-xl" />
                </div>
                <p className="text-3xl font-bold text-accent mb-1">{s.value}</p>
                <p className="text-text-muted text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">{t(T.aboutPage.valuesTag)}</p>
            <h2 className="section-title text-text-primary">
              {t(T.aboutPage.valuesTitle1)}{' '}
              <span className="text-gradient-gold">{t(T.aboutPage.valuesTitle2)}</span>
              {t(T.aboutPage.valuesTitle3)}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {T.aboutPage.values.map((v, i) => (
              <div key={i}
                className="p-6 rounded-2xl bg-surface border border-border hover:border-accent/30 transition-all duration-500 hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${i*0.1}s` }}>
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <span className="text-accent font-bold">{String(i+1).padStart(2,'0')}</span>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">{t(v.title)}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{t(v.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">{t(T.aboutPage.teamTag)}</p>
            <h2 className="section-title text-text-primary">
              {t(T.aboutPage.teamTitle1)} <span className="text-gradient-gold">{t(T.aboutPage.teamTitle2)}</span>
            </h2>
            <p className="section-subtitle mx-auto">{t(T.aboutPage.teamSubtitle)}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {T.aboutPage.team.map((member, i) => (
              <div key={i}
                className="group text-center p-6 rounded-2xl bg-surface border border-border hover:border-accent/30 transition-all duration-500 hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${i*0.15}s` }}>
                <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-5 border-2 border-accent/20 group-hover:border-accent/60 transition-colors">
                  <img src={teamImages[i]} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-1">{member.name}</h3>
                <p className="text-sm text-accent">{t(member.role)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="relative rounded-2xl overflow-hidden p-10 md:p-16 text-center">
            <div className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&auto=format&fit=crop)' }} />
            <div className="absolute inset-0 bg-primary/80" />
            <div className="relative z-10">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-primary mb-4">
                {t(T.aboutPage.ctaTitle1)}{' '}
                <span className="text-gradient-gold">{t(T.aboutPage.ctaTitle2)}</span>{' '}
                {t(T.aboutPage.ctaTitle3)}
              </h2>
              <p className="text-text-secondary max-w-xl mx-auto mb-8">{t(T.aboutPage.ctaSubtitle)}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/rooms">
                  <Button size="lg" icon={FaArrowRight} iconPosition="right">{t(T.aboutPage.ctaBtn1)}</Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg">{t(T.aboutPage.ctaBtn2)}</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
