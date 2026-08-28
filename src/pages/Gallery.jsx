import { useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { galleryImages, galleryCategories } from '../data/gallery';
import { useLang } from '../hooks/useLang';
import { translations as T } from '../i18n/translations';

const Gallery = () => {
  const { t, lang } = useLang();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage,  setSelectedImage]  = useState(null);
  const [lightboxIndex,  setLightboxIndex]  = useState(0);

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox  = (img, i) => { setSelectedImage(img); setLightboxIndex(i); };
  const closeLightbox = () => setSelectedImage(null);
  const goNext = () => { const i = (lightboxIndex+1)%filteredImages.length; setLightboxIndex(i); setSelectedImage(filteredImages[i]); };
  const goPrev = () => { const i = (lightboxIndex-1+filteredImages.length)%filteredImages.length; setLightboxIndex(i); setSelectedImage(filteredImages[i]); };

  return (
    <main>
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1920&auto=format&fit=crop)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary" />
        <div className="relative container-custom text-center z-10">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3 animate-fade-in-down">{t(T.galleryPage.tag)}</p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-4 animate-fade-in-up">
            {t(T.galleryPage.title1)} <span className="text-gradient-gold">{t(T.galleryPage.title2)}</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto animate-fade-in-up stagger-2">{t(T.galleryPage.subtitle)}</p>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {galleryCategories.map(cat => {
              const label = typeof cat.label === 'object' ? (cat.label[lang] || cat.label.uz) : cat.label;
              return (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    activeCategory === cat.value
                      ? 'bg-accent text-primary-dark'
                      : 'bg-surface border border-border text-text-secondary hover:border-accent/30 hover:text-accent'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filteredImages.map((image, i) => (
              <div
                key={image.id}
                className="group relative rounded-2xl overflow-hidden cursor-pointer break-inside-avoid animate-fade-in"
                style={{ animationDelay: `${i*0.04}s` }}
                onClick={() => openLightbox(image, i)}
              >
                <img src={image.url} alt={image.alt} className="w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/50 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-center px-4">
                    <p className="text-white font-medium text-base">{image.alt}</p>
                    <p className="text-accent text-sm mt-1">{t(T.galleryPage.zoom)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-primary/95 flex items-center justify-center animate-fade-in" onClick={closeLightbox}>
          <button onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-accent transition-colors z-10 cursor-pointer">
            <FaTimes className="text-xl" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-4 md:left-8 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-accent transition-colors z-10 cursor-pointer">
            <FaChevronLeft />
          </button>
          <div className="max-w-5xl max-h-[85vh] mx-4" onClick={e => e.stopPropagation()}>
            <img src={selectedImage.url} alt={selectedImage.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-xl animate-scale-in" />
            <p className="text-center text-text-secondary mt-4">{selectedImage.alt}</p>
            <p className="text-center text-text-muted text-sm mt-1">{lightboxIndex+1} / {filteredImages.length}</p>
          </div>
          <button onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-4 md:right-8 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-accent transition-colors z-10 cursor-pointer">
            <FaChevronRight />
          </button>
        </div>
      )}
    </main>
  );
};

export default Gallery;
