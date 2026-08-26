import { FaFilter, FaSortAmountDown } from 'react-icons/fa';
import { roomTypes, priceRanges } from '../../data/rooms';

const RoomFilters = ({ filters, onFilterChange, onSortChange, sort }) => {
  return (
    <div className="glass rounded-2xl p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
        <div className="flex items-center gap-2 text-accent">
          <FaFilter className="text-sm" />
          <span className="text-sm font-medium">Filterlar:</span>
        </div>

        <div className="flex flex-wrap gap-4 flex-1">
          {/* Room Type */}
          <select
            value={filters.type}
            onChange={(e) => onFilterChange('type', e.target.value)}
            className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-accent transition-all cursor-pointer"
          >
            {roomTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>

          {/* Price Range */}
          <select
            value={filters.priceRange}
            onChange={(e) => onFilterChange('priceRange', e.target.value)}
            className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-accent transition-all cursor-pointer"
          >
            {priceRanges.map(range => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>

          {/* Capacity */}
          <select
            value={filters.capacity}
            onChange={(e) => onFilterChange('capacity', e.target.value)}
            className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-accent transition-all cursor-pointer"
          >
            <option value="all">Barcha sig'im</option>
            <option value="2">2 kishigacha</option>
            <option value="4">4 kishigacha</option>
            <option value="6">6 kishigacha</option>
          </select>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <FaSortAmountDown className="text-accent text-sm" />
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary focus:border-accent transition-all cursor-pointer"
          >
            <option value="recommended">Tavsiya etilgan</option>
            <option value="price-low">Narx: past → yuqori</option>
            <option value="price-high">Narx: yuqori → past</option>
            <option value="rating">Reyting bo'yicha</option>
            <option value="size">Hajm bo'yicha</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default RoomFilters;
