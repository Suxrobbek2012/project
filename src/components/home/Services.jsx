import { FaWifi, FaParking, FaSpa, FaSwimmingPool, FaUtensils, FaDumbbell, FaShuttleVan, FaConciergeBell } from 'react-icons/fa';
import { services } from '../../data/services';
import useScrollReveal from '../../hooks/useScrollReveal';

const iconMap = {
  FaWifi, FaParking, FaSpa, FaSwimmingPool, FaUtensils, FaDumbbell, FaShuttleVan, FaConciergeBell,
};

const Services = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.05 });

  return (
    <section className="section-padding bg-surface/30">
      <div className="container-custom">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-12 reveal ${headerVisible ? 'visible' : ''}`}
        >
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
            Bizning xizmatlar
          </p>
          <h2 className="section-title text-text-primary">
            Premium <span className="text-gradient-gold">Xizmatlar</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Mehmonlarimizga eng yuqori darajadagi xizmatlarni taqdim etamiz
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={gridRef}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal ${gridVisible ? 'visible' : ''}`}
        >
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
                  {service.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {service.description}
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
