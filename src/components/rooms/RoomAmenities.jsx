import { FaWifi, FaTv, FaSnowflake, FaGlassMartiniAlt, FaLock, FaWind, FaTshirt, FaCoffee, FaHotTub, FaConciergeBell, FaMountain, FaCrown, FaFire, FaUtensils, FaBook, FaChild, FaBed } from 'react-icons/fa';
import { amenityLabels } from '../../data/rooms';

const iconMap = {
  FaWifi, FaTv, FaSnowflake, FaGlassMartini: FaGlassMartiniAlt, FaLock, FaWind, FaTshirt, FaCoffee,
  FaHotTub, FaConciergeBell, FaMountain, FaCrown, FaFire, FaUtensils, FaBook, FaChild, FaBed,
};

const RoomAmenities = ({ amenities }) => {
  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-4">Qulayliklar</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {amenities.map((amenity) => {
          const amenityData = amenityLabels[amenity];
          if (!amenityData) return null;
          const IconComponent = iconMap[amenityData.icon];

          return (
            <div
              key={amenity}
              className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-border hover:border-accent/20 transition-all"
            >
              {IconComponent && <IconComponent className="text-accent flex-shrink-0" />}
              <span className="text-sm text-text-secondary">{amenityData.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RoomAmenities;
