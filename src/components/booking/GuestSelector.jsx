import { FaMinus, FaPlus, FaUserAlt, FaChild } from 'react-icons/fa';

const Counter = ({ label, icon: Icon, value, onChange, min = 0, max = 10 }) => {
  return (
    <div className="flex items-center justify-between p-5 rounded-xl bg-surface border border-border">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
          <Icon className="text-accent" />
        </div>
        <div>
          <p className="text-text-primary font-medium">{label}</p>
          <p className="text-text-muted text-xs">
            {label === 'Kattalar' ? '18 yoshdan katta' : '0-17 yosh'}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => value > min && onChange(value - 1)}
          disabled={value <= min}
          className="w-8 h-8 rounded-lg bg-surface-light border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <FaMinus className="text-xs" />
        </button>
        <span className="w-8 text-center text-text-primary font-semibold">{value}</span>
        <button
          onClick={() => value < max && onChange(value + 1)}
          disabled={value >= max}
          className="w-8 h-8 rounded-lg bg-surface-light border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <FaPlus className="text-xs" />
        </button>
      </div>
    </div>
  );
};

const GuestSelector = ({ adults, childrenCount, maxCapacity, onGuestsChange }) => {
  const remainingCapacity = maxCapacity - adults - childrenCount;

  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">Mehmonlar soni</h3>
      <p className="text-text-secondary text-sm mb-6">
        Xonaning maksimal sig'imi: <span className="text-accent font-semibold">{maxCapacity} kishi</span>
      </p>

      <div className="space-y-4 max-w-lg">
        <Counter
          label="Kattalar"
          icon={FaUserAlt}
          value={adults}
          onChange={(val) => onGuestsChange(val, childrenCount)}
          min={1}
          max={maxCapacity - childrenCount}
        />
        <Counter
          label="Bolalar"
          icon={FaChild}
          value={childrenCount}
          onChange={(val) => onGuestsChange(adults, val)}
          min={0}
          max={maxCapacity - adults}
        />
      </div>

      {remainingCapacity <= 0 && (
        <p className="text-warning text-sm mt-4">
          ⚠️ Xonaning maksimal sig'imiga yetdingiz
        </p>
      )}
    </div>
  );
};

export default GuestSelector;
