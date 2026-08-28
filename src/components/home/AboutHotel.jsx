import { Link } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import Button from '../common/Button';

const highlights = [
  '15 years of hospitality experience',
  '200+ luxurious modern rooms',
  'World-class chefs & restaurant',
  '24/7 professional guest service',
  'Prime central location',
  'National & international standards',
];

const AboutHotel = () => {
  return (
    <section className="section-padding bg-[#F8F7F4]">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image */}
          <div className="relative animate-fade-in-left">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80"
                alt="South Hotel exterior"
                className="w-full h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-4 md:right-6 bg-white rounded-2xl px-5 py-4 shadow-xl border border-[#E8E5DF] animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#B89B5E]/15 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-[#B89B5E] font-serif">15</span>
                </div>
                <div>
                  <p className="text-[#171717] text-sm font-semibold leading-tight">Years of</p>
                  <p className="text-[#9A9A9A] text-xs">Excellence</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="animate-fade-in-right">
            <p className="section-eyebrow mb-3">About South Hotel</p>
            <h2 className="section-title mb-4">
              A Luxury<br />
              <span style={{ color: '#B89B5E', fontStyle: 'italic' }}>Hospitality</span> Experience
            </h2>
            <p className="text-[#4B4B4B] leading-relaxed mb-4">
              South Hotel has been welcoming guests since 2009, offering the finest in comfort
              and elegance. Our mission is to ensure every guest feels at home — while
              experiencing something truly extraordinary.
            </p>
            <p className="text-[#4B4B4B] leading-relaxed mb-8">
              Modern design, traditional warmth, and professional service come together
              at South Hotel to create an unforgettable stay.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <FaCheckCircle className="text-[#B89B5E] mt-0.5 flex-shrink-0 text-sm" />
                  <span className="text-sm text-[#4B4B4B] leading-snug">{item}</span>
                </div>
              ))}
            </div>

            <Link to="/about">
              <Button icon={FaArrowRight} iconPosition="right">
                Discover More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHotel;
