import { FaFilter, FaSortAmountDown } from 'react-icons/fa';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const RoomFilters = ({ filters, onFilterChange, onSortChange, sort, roomTypeOptions }) => {
  const { t } = useLang();

  return (
    <div className="glass rounded-2xl p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">

        <div className="flex items-center gap-2 text-accent flex-shrink-0">
          <FaFilter className="text-sm" />
          <span className="text-sm font-medium">{t(T.filters.label)}</span>
        </div>

        <div className="flex flex-wrap gap-3 flex-1">
          {/* Type */}
          <select
            value={filters.type}
            onChange={(e) => onFilterChange('type', e.target.value)}
            className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-accent transition-all cursor-pointer"
          >
            {(roomTypeOptions || []).map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          {/* Price */}
          <select
            value={filters.priceRange}
            onChange={(e) => onFilterChange('priceRange', e.target.value)}
            className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-accent transition-all cursor-pointer"
          >
            <option value="all">{t(T.filters.allPrices)}</option>
            <option value="0-150">{t(T.filters.up150)}</option>
            <option value="150-300">{t(T.filters.r150_300)}</option>
            <option value="300-500">{t(T.filters.r300_500)}</option>
            <option value="500+">{t(T.filters.over500)}</option>
          </select>

          {/* Capacity */}
          <select
            value={filters.capacity}
            onChange={(e) => onFilterChange('capacity', e.target.value)}
            className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-accent transition-all cursor-pointer"
          >
            <option value="all">{t(T.filters.allCap)}</option>
            <option value="2">{t(T.filters.cap2)}</option>
            <option value="4">{t(T.filters.cap4)}</option>
            <option value="6">{t(T.filters.cap6)}</option>
          </select>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <FaSortAmountDown className="text-accent text-sm" />
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-accent transition-all cursor-pointer"
          >
            <option value="recommended">{t(T.filters.recommended)}</option>
            <option value="price-low">{t(T.filters.priceLow)}</option>
            <option value="price-high">{t(T.filters.priceHigh)}</option>
            <option value="rating">{t(T.filters.rating)}</option>
            <option value="size">{t(T.filters.size)}</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default RoomFilters;
