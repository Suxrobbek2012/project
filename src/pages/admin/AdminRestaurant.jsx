import { FaUtensils, FaClock, FaCheckCircle } from 'react-icons/fa';

const AdminRestaurant = () => {
  const restaurantInfo = {
    name: 'South Hotel Restaurant & Bar',
    description: 'Experience fine dining with a fusion of national and international cuisine',
    openHours: '08:00 - 23:00',
    breakfast: '08:00 - 10:00',
    lunch: '12:00 - 15:00',
    dinner: '18:00 - 22:00',
    capacity: 80,
    features: [
      'Breakfast Buffet',
      'À la carte Menu',
      'National Cuisine',
      'International Dishes',
      'Vegetarian Options',
      'Bar Service',
      'Private Dining',
      'Room Service',
    ],
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Restaurant Management</h1>
        <p className="text-text-muted">Manage restaurant information and services</p>
      </div>

      {/* Restaurant Info Card */}
      <div className="glass rounded-2xl border border-border p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center">
            <FaUtensils className="text-3xl text-accent" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-text-primary mb-2">{restaurantInfo.name}</h2>
            <p className="text-text-secondary">{restaurantInfo.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-surface-light border border-border">
            <p className="text-xs text-text-muted mb-1">Operating Hours</p>
            <div className="flex items-center gap-2">
              <FaClock className="text-accent" />
              <p className="text-sm font-medium text-text-primary">{restaurantInfo.openHours}</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-surface-light border border-border">
            <p className="text-xs text-text-muted mb-1">Breakfast</p>
            <p className="text-sm font-medium text-text-primary">{restaurantInfo.breakfast}</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-light border border-border">
            <p className="text-xs text-text-muted mb-1">Lunch</p>
            <p className="text-sm font-medium text-text-primary">{restaurantInfo.lunch}</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-light border border-border">
            <p className="text-xs text-text-muted mb-1">Dinner</p>
            <p className="text-sm font-medium text-text-primary">{restaurantInfo.dinner}</p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="glass rounded-2xl border border-border p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">Restaurant Features</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {restaurantInfo.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 p-3 rounded-xl bg-surface-light border border-border">
              <FaCheckCircle className="text-green-400 flex-shrink-0" />
              <span className="text-sm text-text-primary">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass rounded-2xl border border-border p-6">
          <p className="text-sm text-text-muted mb-1">Seating Capacity</p>
          <p className="text-3xl font-bold text-text-primary">{restaurantInfo.capacity}</p>
          <p className="text-xs text-text-muted mt-1">Maximum guests</p>
        </div>
        <div className="glass rounded-2xl border border-border p-6">
          <p className="text-sm text-text-muted mb-1">Services</p>
          <p className="text-3xl font-bold text-accent">{restaurantInfo.features.length}</p>
          <p className="text-xs text-text-muted mt-1">Active services</p>
        </div>
        <div className="glass rounded-2xl border border-border p-6">
          <p className="text-sm text-text-muted mb-1">Open Hours</p>
          <p className="text-3xl font-bold text-green-400">15</p>
          <p className="text-xs text-text-muted mt-1">Hours per day</p>
        </div>
      </div>
    </div>
  );
};

export default AdminRestaurant;
