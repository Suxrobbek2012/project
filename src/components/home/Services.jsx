import { 
  FaWifi, FaParking, FaUtensils, FaDumbbell, FaCar, FaConciergeBell, 
  FaCoffee, FaLanguage, FaShieldAlt, FaTshirt, FaUsers, FaBuilding 
} from 'react-icons/fa';
import { services } from '../../data/services';
import useScrollReveal from '../../hooks/useScrollReveal';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const iconMap = { 
  FaWifi, FaParking, FaUtensils, FaDumbbell, FaCar, FaConciergeBell,
  FaCoffee, FaLanguage, FaShieldAlt, FaTshirt, FaUsers, FaBuilding
};

const Services = () => {
  const { t, lang } = useLang();
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef,   isVisible: gridVisible   } = useScrollReveal({ threshold: 0.05 });

  return (
    <section className="section-padding bg-surface/30">
      <div className="container-custom">
        <div ref={headerRef} className={`text-center mb-12 reveal ${headerVisible ? 'visible' : ''}`}>
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">{t(T.services.tag)}</p>
          <h2 className="section-title text-text-primary">
            {t(T.services.title1)} <span className="text-gradient-gold">{t(T.services.title2)}</span>
          </h2>
          <p className="section-subtitle mx-auto">{t(T.services.subtitle)}</p>
        </div>

        <div ref={gridRef} className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal ${gridVisible ? 'visible' : ''}`}>
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/5"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  {IconComponent && <IconComponent className="text-xl text-accent" />}
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
                  {service.title[lang] || service.title.uz}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {service.description[lang] || service.description.uz}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
