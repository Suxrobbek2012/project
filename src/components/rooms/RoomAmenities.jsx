import {
  FaWifi, FaTv, FaSnowflake, FaGlassMartiniAlt, FaLock, FaWind,
  FaTshirt, FaCoffee, FaHotTub, FaConciergeBell, FaMountain,
  FaCrown, FaFire, FaUtensils, FaBook, FaChild, FaBed,
} from 'react-icons/fa';
import { amenityLabels } from '../../data/rooms';

const iconMap = {
  FaWifi, FaTv, FaSnowflake,
  FaGlassMartini: FaGlassMartiniAlt,
  FaLock, FaWind, FaTshirt, FaCoffee,
  FaHotTub, FaConciergeBell, FaMountain, FaCrown,
  FaFire, FaUtensils, FaBook, FaChild, FaBed,
};

const RoomAmenities = ({ amenities }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-[#171717] mb-4">Amenities</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {amenities.map(key => {
          const data = amenityLabels[key];
          if (!data) return null;
          const Icon = iconMap[data.icon];
          return (
            <div
              key={key}
              className="flex items-center gap-3 px-3 py-3 rounded-xl bg-[#F8F7F4] border border-[#E8E5DF] hover:border-[#B89B5E]/30 transition-colors"
            >
              {Icon && <Icon className="text-[#B89B5E] text-sm flex-shrink-0" />}
              <span className="text-xs text-[#4B4B4B] font-medium leading-tight">{data.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RoomAmenities;
