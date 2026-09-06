import { Link } from 'react-router-dom';
import { FaArrowRight, FaImages } from 'react-icons/fa';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';
import { galleryImages as hotelGalleryImages } from '../../data/gallery';

const galleryPreview = [
  { image: hotelGalleryImages.find((item) => item.id === 31), span: 'col-span-2 row-span-2' },
  { image: hotelGalleryImages.find((item) => item.id === 17), span: '' },
  { image: hotelGalleryImages.find((item) => item.id === 25), span: '' },
  { image: hotelGalleryImages.find((item) => item.id === 35), span: 'col-span-2' },
  { image: hotelGalleryImages.find((item) => item.id === 26), span: '' },
  { image: hotelGalleryImages.find((item) => item.id === 4), span: '' },
];

const GalleryPreview = () => {
  const { t } = useLang();

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">{t(T.gallerySection.tag)}</p>
            <h2 className="section-title text-text-primary">
              {t(T.gallerySection.title1)} <span className="text-gradient-gold">{t(T.gallerySection.title2)}</span>
            </h2>
            <p className="section-subtitle">{t(T.gallerySection.subtitle)}</p>
          </div>
          <Link to="/gallery" className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all duration-300 font-medium whitespace-nowrap">
            <FaImages className="text-sm flex-shrink-0" />
            {t(T.gallerySection.allPhotos)}
            <FaArrowRight className="text-sm flex-shrink-0" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryPreview.map(({ image, span }, i) => (
            <div
              key={image.id}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${span} animate-fade-in`}
              style={{ animationDelay: `${i * 0.1}s` }}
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
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-500 flex items-center justify-center">
                <p className="text-white font-medium opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
