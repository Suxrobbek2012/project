import { useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { galleryImages, galleryCategories } from '../data/gallery';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = 'unset';
  };

  const goPrev = () => {
    setLightboxIndex(i => (i - 1 + filtered.length) % filtered.length);
  };

  const goNext = () => {
    setLightboxIndex(i => (i + 1) % filtered.length);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'Escape') closeLightbox();
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20">
        {/* Page Header */}
        <div className="relative bg-surface/30 border-b border-border py-16 mb-10">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1920"
              alt=""
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-primary" />
          </div>
          <div className="relative container-custom text-center">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2 animate-fade-in-down">
              Galereya
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-text-primary mb-4 animate-fade-in-up">
              Bizning <span className="text-gradient-gold">Manzaralar</span>
            </h1>
            <p className="text-text-secondary max-w-xl mx-auto animate-fade-in-up stagger-2">
              Grand Hotel Saryo'ning go'zal ko'rinishlari bilan tanishing
            </p>
          </div>
        </div>

        <div className="container-custom">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {galleryCategories.map(cat => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.value
                    ? 'bg-accent text-primary-dark'
                    : 'bg-surface border border-border text-text-secondary hover:border-accent/40 hover:text-accent'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filtered.map((img, index) => (
              <div
                key={img.id}
                className="group relative break-inside-avoid rounded-xl overflow-hidden cursor-pointer animate-fade-in"
                style={{ animationDelay: `${(index % 8) * 0.06}s` }}
                onClick={() => openLightbox(index)}
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/50 transition-all duration-400 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 text-center">
                    <FaExpand className="text-white text-2xl mx-auto mb-2" />
                    <p className="text-white text-sm font-medium">{img.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
          aria-label="Rasm ko'rish"
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer z-10"
            aria-label="Yopish"
          >
            <FaTimes className="text-xl" />
          </button>

          {/* Counter */}
          <div className="absolute top-5 left-5 px-4 py-2 rounded-xl bg-white/10 text-white text-sm">
            {lightboxIndex + 1} / {filtered.length}
          </div>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-4 md:left-8 p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer z-10"
            aria-label="Oldingi rasm"
          >
            <FaChevronLeft className="text-xl" />
          </button>

          {/* Image */}
          <div className="max-w-5xl max-h-[85vh] mx-16" onClick={e => e.stopPropagation()}>
            <img
              src={filtered[lightboxIndex]?.url}
              alt={filtered[lightboxIndex]?.alt}
              className="max-w-full max-h-[80vh] object-contain rounded-xl animate-scale-in"
            />
            <p className="text-center text-white/60 text-sm mt-3">
              {filtered[lightboxIndex]?.alt}
            </p>
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-4 md:right-8 p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer z-10"
            aria-label="Keyingi rasm"
          >
            <FaChevronRight className="text-xl" />
          </button>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Gallery;
