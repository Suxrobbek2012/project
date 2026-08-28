import { Link } from 'react-router-dom';
import { FaArrowRight, FaImages } from 'react-icons/fa';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&auto=format&fit=crop', alt: 'Lobby',       span: 'col-span-2 row-span-2' },
  { url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&auto=format&fit=crop',    alt: 'Restaurant', span: ''           },
  { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&auto=format&fit=crop', alt: 'Pool',       span: ''           },
  { url: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400&auto=format&fit=crop', alt: 'Spa',        span: 'col-span-2' },
  { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&auto=format&fit=crop', alt: 'Exterior',   span: ''           },
  { url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&auto=format&fit=crop', alt: 'Suite',      span: ''           },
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
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${img.span} animate-fade-in`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <img src={img.url} alt={img.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-500 flex items-center justify-center">
                <p className="text-white font-medium opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {img.alt}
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
