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
          style={{ backgroundImage: 'url(/img/hero.jpg)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.length === 0 ? (
              <div className="col-span-full text-center py-20">
                <p className="text-text-secondary text-lg">Rasmlar topilmadi</p>
                <p className="text-text-muted text-sm mt-2">Boshqa kategoriyani tanlang</p>
              </div>
            ) : (
              filteredImages.map((image, i) => (
                <div
                  key={image.id}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer animate-fade-in border-2 border-accent/30 hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/20 aspect-[4/3]"
                  style={{ animationDelay: `${i*0.05}s` }}
                  onClick={() => openLightbox(image, i)}
                >
                  <img 
                    src={image.url} 
                    alt={image.alt} 
                    className="block w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = '/img/hero.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center p-4">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-center">
                      <p className="text-white font-bold text-base mb-1">{image.alt}</p>
                      <p className="text-accent text-sm font-semibold">{t(T.galleryPage.zoom)}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in" onClick={closeLightbox}>
          <button onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-accent/20 backdrop-blur-md border-2 border-accent flex items-center justify-center text-white hover:text-accent hover:bg-accent/30 transition-colors z-10 cursor-pointer">
            <FaTimes className="text-xl" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-accent/20 backdrop-blur-md border-2 border-accent flex items-center justify-center text-white hover:text-accent hover:bg-accent/30 transition-colors z-10 cursor-pointer">
            <FaChevronLeft />
          </button>
          <div className="max-w-5xl max-h-[85vh] mx-4" onClick={e => e.stopPropagation()}>
            <img src={selectedImage.url} alt={selectedImage.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-xl animate-scale-in border-2 border-accent/50" />
            <p className="text-center text-white font-semibold mt-4 text-lg">{selectedImage.alt}</p>
            <p className="text-center text-accent text-sm mt-1 font-medium">{lightboxIndex+1} / {filteredImages.length}</p>
          </div>
          <button onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-accent/20 backdrop-blur-md border-2 border-accent flex items-center justify-center text-white hover:text-accent hover:bg-accent/30 transition-colors z-10 cursor-pointer">
            <FaChevronRight />
          </button>
        </div>
      )}
    </main>
  );
};

export default Gallery;
