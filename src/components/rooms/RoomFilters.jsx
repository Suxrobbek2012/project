import { FaSlidersH, FaSortAmountDown } from 'react-icons/fa';
import { roomTypes, priceRanges } from '../../data/rooms';

const selectClass =
  'bg-white border border-[#E8E5DF] rounded-xl px-4 py-2.5 text-sm text-[#171717] focus:border-[#B89B5E] focus:outline-none transition-colors cursor-pointer appearance-none';

const RoomFilters = ({ filters, onFilterChange, onSortChange, sort }) => {
  return (
    <div className="bg-white border border-[#E8E5DF] rounded-2xl px-5 py-4 mb-6 shadow-sm">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">

        {/* Label */}
        <div className="flex items-center gap-2 text-[#B89B5E] flex-shrink-0">
          <FaSlidersH className="text-sm" />
          <span className="text-sm font-semibold text-[#171717]">Filters</span>
        </div>

        {/* Filter selects */}
        <div className="flex flex-wrap gap-3 flex-1">
          <select
            value={filters.type}
            onChange={e => onFilterChange('type', e.target.value)}
            className={selectClass}
            aria-label="Room type"
          >
            {roomTypes.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>

          <select
            value={filters.priceRange}
            onChange={e => onFilterChange('priceRange', e.target.value)}
            className={selectClass}
            aria-label="Price range"
          >
            {priceRanges.map(r => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>

          <select
            value={filters.capacity}
            onChange={e => onFilterChange('capacity', e.target.value)}
            className={selectClass}
            aria-label="Capacity"
          >
            <option value="all">Any capacity</option>
            <option value="2">Up to 2 guests</option>
            <option value="4">Up to 4 guests</option>
            <option value="6">Up to 6 guests</option>
          </select>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <FaSortAmountDown className="text-[#B89B5E] text-sm" />
          <select
            value={sort}
            onChange={e => onSortChange(e.target.value)}
            className={selectClass}
            aria-label="Sort by"
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
            <option value="rating">Top Rated</option>
            <option value="size">Largest First</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default RoomFilters;
