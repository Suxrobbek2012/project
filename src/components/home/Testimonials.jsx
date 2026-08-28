import { useState, useEffect, useCallback } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { testimonials } from '../../data/testimonials';
import { getRelativeTime } from '../../utils/dateUtils';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const Testimonials = () => {
  const { t, lang } = useLang();
  const [current,     setCurrent]     = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback((index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const goNext = useCallback(() => goTo((current + 1) % testimonials.length), [current, goTo]);
  const goPrev = useCallback(() => goTo((current - 1 + testimonials.length) % testimonials.length), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(goNext, 6000);
    return () => clearInterval(timer);
  }, [goNext]);

  const testimonial = testimonials[current];
  // Support multilang comments if available
  const comment = typeof testimonial.comment === 'object'
    ? (testimonial.comment[lang] || testimonial.comment.uz)
    : testimonial.comment;

  return (
    <section className="section-padding bg-surface/30">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">{t(T.testimonials.tag)}</p>
          <h2 className="section-title text-text-primary">
            {t(T.testimonials.title1)} <span className="text-gradient-gold">{t(T.testimonials.title2)}</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative glass rounded-2xl p-8 md:p-12 text-center">
            <div className="absolute top-6 left-6 md:top-8 md:left-8">
              <FaQuoteLeft className="text-3xl text-accent/20" />
            </div>

            <div className={`transition-all duration-500 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
              <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden border-2 border-accent/30">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center justify-center gap-1 mb-4">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar key={i} className={`text-sm ${i < testimonial.rating ? 'text-accent' : 'text-surface-lighter'}`} />
                ))}
              </div>
              <p className="text-text-secondary text-lg leading-relaxed mb-6 italic">"{comment}"</p>
              <div>
                <p className="text-text-primary font-semibold">{testimonial.name}</p>
                <p className="text-text-muted text-sm">{testimonial.role} • {getRelativeTime(testimonial.date)}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button onClick={goPrev} className="w-10 h-10 rounded-xl bg-surface-light border border-border hover:border-accent/30 flex items-center justify-center text-text-muted hover:text-accent transition-all cursor-pointer">
                <FaChevronLeft className="text-sm" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => goTo(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${i === current ? 'w-8 bg-accent' : 'w-2 bg-surface-lighter hover:bg-text-muted'}`}
                  />
                ))}
              </div>
              <button onClick={goNext} className="w-10 h-10 rounded-xl bg-surface-light border border-border hover:border-accent/30 flex items-center justify-center text-text-muted hover:text-accent transition-all cursor-pointer">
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
