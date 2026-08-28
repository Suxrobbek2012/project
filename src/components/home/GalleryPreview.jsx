import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const images = [
  { url: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', alt: 'Grand Lobby', tall: true },
  { url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80', alt: 'Restaurant' },
  { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80', alt: 'Pool' },
  { url: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&q=80', alt: 'Spa' },
  { url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80', alt: 'Suite' },
];

const GalleryPreview = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="section-eyebrow mb-2">Gallery</p>
            <h2 className="section-title">
              See Our <span style={{ color: '#B89B5E', fontStyle: 'italic' }}>Spaces</span>
            </h2>
            <p className="section-subtitle mt-2">
              A glimpse into the beauty and comfort of South Hotel.
            </p>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#B89B5E] hover:text-[#9A8048] transition-colors group whitespace-nowrap"
          >
            View All Photos
            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid — 2-column layout with tall first image */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {/* Large image spans 2 rows */}
          <div className="row-span-2 rounded-2xl overflow-hidden cursor-pointer group relative">
            <img
              src={images[0].url}
              alt={images[0].alt}
              className="w-full h-full object-cover min-h-[260px] md:min-h-[400px] transition-transform duration-600 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-400 flex items-end p-4">
              <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {images[0].alt}
              </span>
            </div>
          </div>

          {/* 4 smaller images */}
          {images.slice(1).map((img, i) => (
            <div key={i} className="rounded-2xl overflow-hidden cursor-pointer group relative aspect-[4/3]">
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-400 flex items-end p-3">
                <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
