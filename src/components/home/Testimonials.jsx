import { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { testimonials } from '../../data/testimonials';
import { getRelativeTime } from '../../utils/dateUtils';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = (index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goNext = () => goTo((current + 1) % testimonials.length);
  const goPrev = () => goTo((current - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(goNext, 6000);
    return () => clearInterval(timer);
  }, [current]);

  const testimonial = testimonials[current];

  return (
    <section className="section-padding bg-surface/30">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
            Sharhlar
          </p>
          <h2 className="section-title text-text-primary">
            Mehmonlar <span className="text-gradient-gold">Fikrlari</span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative glass rounded-2xl p-8 md:p-12 text-center">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 md:top-8 md:left-8">
              <FaQuoteLeft className="text-3xl text-accent/20" />
            </div>

            {/* Content */}
            <div className={`transition-all duration-500 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
              {/* Avatar */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden border-2 border-accent/30">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Stars */}
              <div className="flex items-center justify-center gap-1 mb-4">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar
                    key={i}
                    className={`text-sm ${i < testimonial.rating ? 'text-accent' : 'text-surface-lighter'}`}
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="text-text-secondary text-lg leading-relaxed mb-6 italic">
                "{testimonial.comment}"
              </p>

              {/* Author */}
              <div>
                <p className="text-text-primary font-semibold">{testimonial.name}</p>
                <p className="text-text-muted text-sm">{testimonial.role} • {getRelativeTime(testimonial.date)}</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={goPrev}
                className="w-10 h-10 rounded-xl bg-surface-light border border-border hover:border-accent/30 flex items-center justify-center text-text-muted hover:text-accent transition-all cursor-pointer"
              >
                <FaChevronLeft className="text-sm" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      i === current ? 'w-8 bg-accent' : 'w-2 bg-surface-lighter hover:bg-text-muted'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={goNext}
                className="w-10 h-10 rounded-xl bg-surface-light border border-border hover:border-accent/30 flex items-center justify-center text-text-muted hover:text-accent transition-all cursor-pointer"
              >
                <FaChevronRight className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
