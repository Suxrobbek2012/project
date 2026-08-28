import { Link } from 'react-router-dom';
import { FaArrowRight, FaStar, FaConciergeBell, FaAward } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" aria-label="Hero">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
      </div>

      {/* Content */}
      <div className="relative container-custom z-10 pt-28 pb-20">
        <div className="max-w-2xl">

          {/* Eyebrow badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 mb-8 animate-fade-in-down"
            style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)' }}
          >
            <FaAward style={{ color: '#B89B5E', fontSize: '0.75rem' }} />
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.88)' }}>
              5-Star Premium Hotel
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-serif font-bold leading-tight mb-6 animate-fade-in-up text-white"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.08 }}
          >
            A Stay Worth<br />
            <em style={{ color: '#CDB47A', fontStyle: 'italic', fontWeight: 400 }}>
              Remembering
            </em>
          </h1>

          {/* Subtitle */}
          <p
            className="leading-relaxed mb-10 max-w-lg animate-fade-in-up stagger-2"
            style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.72)' }}
          >
            Comfort, elegance and exceptional hospitality — all in one place.
            Welcome to South Hotel.
          </p>

          {/* CTA buttons — plain <a>/<button> styled directly, no className override needed */}
          <div className="flex flex-wrap items-center gap-4 mb-16 animate-fade-in-up stagger-3">

            {/* Primary — gold */}
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base text-white transition-all duration-200 active:scale-95 shadow-lg hover:shadow-xl whitespace-nowrap"
              style={{ background: '#B89B5E' }}
              onMouseEnter={e => e.currentTarget.style.background = '#9A8048'}
              onMouseLeave={e => e.currentTarget.style.background = '#B89B5E'}
            >
              Explore Rooms
              <FaArrowRight style={{ fontSize: '0.85em' }} />
            </Link>

            {/* Secondary — white outline */}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base transition-all duration-200 active:scale-95 whitespace-nowrap"
              style={{
                border: '2px solid rgba(255,255,255,0.55)',
                color: 'white',
                background: 'transparent',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'white';
                e.currentTarget.style.color = '#171717';
                e.currentTarget.style.border = '2px solid white';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.border = '2px solid rgba(255,255,255,0.55)';
              }}
            >
              Book Your Stay
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-8 animate-fade-in-up stagger-4">
            {[
              { icon: FaStar,         value: '5.0',  label: 'Rating'          },
              { icon: FaAward,        value: '15+',  label: 'Years Experience' },
              { icon: FaConciergeBell, value: '200+', label: 'Premium Rooms'  },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <div
                  className="flex-shrink-0 flex items-center justify-center rounded-xl"
                  style={{
                    width: 44, height: 44,
                    background: 'rgba(255,255,255,0.10)',
                    backdropFilter: 'blur(6px)',
                  }}
                >
                  <stat.icon style={{ color: '#B89B5E', fontSize: '1rem' }} />
                </div>
                <div>
                  <p className="text-xl font-bold text-white" style={{ lineHeight: 1.2 }}>
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float" aria-hidden="true">
        <div
          className="flex items-start justify-center pt-1.5 rounded-full"
          style={{ width: 22, height: 38, border: '2px solid rgba(255,255,255,0.28)' }}
        >
          <div
            className="rounded-full animate-bounce"
            style={{ width: 4, height: 10, background: 'rgba(255,255,255,0.55)' }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
