import { galleryImages, galleryCategories } from '../../data/gallery';
import { FaImages, FaEye } from 'react-icons/fa';
import { useLang } from '../../hooks/useLang';

const AdminGallery = () => {
  const { lang } = useLang();

  const categories = [{ value: 'all', label: { uz: 'Barchasi', ru: 'Все', en: 'All' } }, ...galleryCategories.filter((cat) => cat.value !== 'all')];

  const getCategoryCount = (categoryId) => {
    if (categoryId === 'all') return galleryImages.length;
    return galleryImages.filter((img) => img.category === categoryId).length;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Gallery Management</h1>
        <p className="text-text-muted">Manage hotel gallery images</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <div key={cat.value} className="glass rounded-2xl border border-border p-4">
            <p className="text-xs text-text-muted mb-1">{cat.label[lang] || cat.label.uz}</p>
            <p className="text-2xl font-bold text-text-primary">{getCategoryCount(cat.value)}</p>
          </div>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="glass rounded-2xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-text-primary">Gallery Images</h2>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <FaImages />
            <span>{galleryImages.length} images</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image) => (
            <div key={image.id} className="group relative rounded-xl overflow-hidden bg-surface-light border border-border hover:border-accent/30 transition-all">
              <div className="aspect-square">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = '/img/hero.jpg';
                  }}
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <p className="text-white font-medium text-sm mb-1">
                  {image.alt}
                </p>
                <span className="text-xs text-white/70 capitalize">{image.category}</span>
                <div className="mt-2 flex gap-2">
                  <button className="px-3 py-1.5 rounded-lg bg-white/20 backdrop-blur-sm text-white text-xs hover:bg-white/30 transition-colors flex items-center gap-1">
                    <FaEye /> View
                  </button>
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-2 right-2">
                <span className="px-2 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-white text-xs capitalize">
                  {image.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminGallery;
