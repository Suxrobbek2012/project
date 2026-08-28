import {
  FaWifi, FaParking, FaSpa, FaSwimmingPool,
  FaUtensils, FaDumbbell, FaShuttleVan, FaConciergeBell,
} from 'react-icons/fa';
import { services } from '../../data/services';

const iconMap = {
  FaWifi, FaParking, FaSpa, FaSwimmingPool,
  FaUtensils, FaDumbbell, FaShuttleVan, FaConciergeBell,
};

const Services = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-eyebrow mb-2">What We Offer</p>
          <h2 className="section-title mx-auto">Hotel <span style={{ color: '#B89B5E', fontStyle: 'italic' }}>Services</span></h2>
          <p className="section-subtitle mx-auto text-center mt-2">
            Every service designed to make your stay comfortable and memorable.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="group p-6 rounded-2xl bg-[#F8F7F4] border border-[#E8E5DF] hover:border-[#B89B5E]/40 hover:bg-white hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-[#B89B5E]/10 flex items-center justify-center mb-4 group-hover:bg-[#B89B5E]/20 transition-colors">
                  {Icon && <Icon className="text-[#B89B5E] text-lg" />}
                </div>
                <h3 className="text-[0.95rem] font-semibold text-[#171717] mb-1.5 group-hover:text-[#B89B5E] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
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
