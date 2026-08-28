import { useState, useEffect, useRef } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { testimonials } from '../../data/testimonials';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const go = (index) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 400);
  };

  const next = () => go((current + 1) % testimonials.length);
  const prev = () => go((current - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 6000);
    return () => clearInterval(timerRef.current);
  }, [current]);

  const t = testimonials[current];

  return (
    <section className="section-padding bg-[#F8F7F4]">
      <div className="container-custom">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-eyebrow mb-2">Guest Reviews</p>
          <h2 className="section-title">
            What Our <span style={{ color: '#B89B5E', fontStyle: 'italic' }}>Guests</span> Say
          </h2>
        </div>

        {/* Card */}
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-white rounded-3xl px-8 py-10 md:px-12 md:py-12 shadow-md border border-[#E8E5DF] text-center overflow-hidden">

            {/* Decorative quote */}
            <FaQuoteLeft className="absolute top-6 left-7 text-4xl text-[#B89B5E]/10" aria-hidden="true" />

            {/* Inner content */}
            <div
              className="transition-all duration-400"
              style={{ opacity: animating ? 0 : 1, transform: animating ? 'translateY(8px)' : 'translateY(0)' }}
            >
              {/* Avatar */}
              <div className="w-16 h-16 mx-auto mb-5 rounded-full overflow-hidden border-2 border-[#B89B5E]/30 shadow-sm">
                <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
              </div>

              {/* Stars */}
              <div className="flex items-center justify-center gap-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar key={i} className={`text-sm ${i < t.rating ? 'text-[#B89B5E]' : 'text-[#E8E5DF]'}`} />
                ))}
              </div>

              {/* Comment */}
              <p className="text-[#4B4B4B] text-base leading-relaxed mb-6 italic max-w-lg mx-auto">
                "{t.comment}"
              </p>

              {/* Author */}
              <p className="font-semibold text-[#171717] text-sm">{t.name}</p>
              <p className="text-[#9A9A9A] text-xs mt-0.5">{t.role} · Verified Guest</p>
            </div>

            {/* Nav */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                aria-label="Previous review"
                className="w-9 h-9 rounded-xl border border-[#E8E5DF] bg-white flex items-center justify-center text-[#9A9A9A] hover:border-[#B89B5E] hover:text-[#B89B5E] transition-all cursor-pointer"
              >
                <FaChevronLeft className="text-xs" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    aria-label={`Go to review ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      i === current ? 'w-7 bg-[#B89B5E]' : 'w-2 bg-[#E8E5DF] hover:bg-[#D4CFC6]'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                aria-label="Next review"
                className="w-9 h-9 rounded-xl border border-[#E8E5DF] bg-white flex items-center justify-center text-[#9A9A9A] hover:border-[#B89B5E] hover:text-[#B89B5E] transition-all cursor-pointer"
              >
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
