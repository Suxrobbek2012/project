import {
  FaWifi, FaTv, FaSnowflake, FaGlassMartiniAlt, FaLock, FaWind,
  FaTshirt, FaCoffee, FaHotTub, FaConciergeBell, FaMountain,
  FaCrown, FaFire, FaUtensils, FaBook, FaChild, FaBed,
} from 'react-icons/fa';
import { useLang } from '../../hooks/useLang';

const iconMap = {
  FaWifi, FaTv, FaSnowflake, FaGlassMartini: FaGlassMartiniAlt,
  FaLock, FaWind, FaTshirt, FaCoffee, FaHotTub, FaConciergeBell,
  FaMountain, FaCrown, FaFire, FaUtensils, FaBook, FaChild, FaBed,
};

// Multilang amenity labels
const amenityData = {
  wifi:        { label: { uz: 'Bepul Wi-Fi',       ru: 'Бесплатный Wi-Fi',   en: 'Free Wi-Fi'       }, icon: 'FaWifi'         },
  tv:          { label: { uz: 'Smart TV',           ru: 'Смарт ТВ',           en: 'Smart TV'         }, icon: 'FaTv'           },
  ac:          { label: { uz: 'Konditsioner',       ru: 'Кондиционер',        en: 'Air Conditioning' }, icon: 'FaSnowflake'    },
  minibar:     { label: { uz: 'Mini-bar',           ru: 'Мини-бар',           en: 'Mini Bar'         }, icon: 'FaGlassMartini' },
  safe:        { label: { uz: 'Seyf',               ru: 'Сейф',               en: 'Safe'             }, icon: 'FaLock'         },
  hairdryer:   { label: { uz: 'Fen',                ru: 'Фен',                en: 'Hair Dryer'       }, icon: 'FaWind'         },
  bathrobe:    { label: { uz: 'Xalat',              ru: 'Халат',              en: 'Bathrobe'         }, icon: 'FaTshirt'       },
  coffee:      { label: { uz: 'Kofe mashina',       ru: 'Кофемашина',         en: 'Coffee Machine'   }, icon: 'FaCoffee'       },
  jacuzzi:     { label: { uz: 'Jacuzzi',            ru: 'Джакузи',            en: 'Jacuzzi'          }, icon: 'FaHotTub'       },
  butler:      { label: { uz: 'Butler xizmati',     ru: 'Услуги батлера',     en: 'Butler Service'   }, icon: 'FaConciergeBell'},
  terrace:     { label: { uz: 'Shaxsiy terrasa',    ru: 'Личная терраса',     en: 'Private Terrace'  }, icon: 'FaMountain'     },
  vip:         { label: { uz: 'VIP xizmat',         ru: 'VIP-сервис',         en: 'VIP Service'      }, icon: 'FaCrown'        },
  sauna:       { label: { uz: 'Sauna',              ru: 'Сауна',              en: 'Sauna'            }, icon: 'FaFire'         },
  kitchen:     { label: { uz: 'Shaxsiy oshxona',   ru: 'Личная кухня',       en: 'Private Kitchen'  }, icon: 'FaUtensils'     },
  library:     { label: { uz: 'Kutubxona',          ru: 'Библиотека',         en: 'Library'          }, icon: 'FaBook'         },
  kids:        { label: { uz: "Bolalar uchun",      ru: 'Для детей',          en: "For Children"     }, icon: 'FaChild'        },
  'extra-bed': { label: { uz: "Qo'shimcha karavot", ru: 'Доп. кровать',       en: 'Extra Bed'        }, icon: 'FaBed'          },
};

const RoomAmenities = ({ amenities }) => {
  const { lang, t } = useLang();

  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-4">
        { { uz: 'Qulayliklar', ru: 'Удобства', en: 'Amenities' }[lang] }
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {amenities.map((key) => {
          const data = amenityData[key];
          if (!data) return null;
          const Icon = iconMap[data.icon];
          return (
            <div key={key} className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-border hover:border-accent/20 transition-all">
              {Icon && <Icon className="text-accent flex-shrink-0" />}
              <span className="text-sm text-text-secondary">{data.label[lang] || data.label.uz}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RoomAmenities;
