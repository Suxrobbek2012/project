import { FaMinus, FaPlus, FaUserAlt, FaChild } from 'react-icons/fa';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';

const Counter = ({ label, sublabel, icon: Icon, value, onChange, min = 0, max = 10 }) => (
  <div className="flex items-center justify-between p-5 rounded-xl bg-surface border border-border">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
        <Icon className="text-accent" />
      </div>
      <div>
        <p className="text-text-primary font-medium">{label}</p>
        <p className="text-text-muted text-xs">{sublabel}</p>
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

const GuestSelector = ({ adults, childrenCount, maxCapacity, onGuestsChange }) => {
  const { t, lang } = useLang();

  const maxCapLabel = T.booking.maxCap[lang]?.(maxCapacity)
    ?? `Xonaning maksimal sig'imi: ${maxCapacity} kishi`;

  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">{t(T.booking.step2)}</h3>
      <p className="text-text-secondary text-sm mb-6">{maxCapLabel}</p>

      <div className="space-y-4 max-w-lg">
        <Counter
          label={t(T.booking.adults)}
          sublabel={t(T.booking.adultDesc)}
          icon={FaUserAlt}
          value={adults}
          onChange={(v) => onGuestsChange(v, childrenCount)}
          min={1}
          max={maxCapacity - childrenCount}
        />
        <Counter
          label={t(T.booking.children)}
          sublabel={t(T.booking.childDesc)}
          icon={FaChild}
          value={childrenCount}
          onChange={(v) => onGuestsChange(adults, v)}
          min={0}
          max={maxCapacity - adults}
        />
      </div>

      {(adults + childrenCount) >= maxCapacity && (
        <p className="text-warning text-sm mt-4">{t(T.booking.capReached)}</p>
      )}
    </div>
  );
};

export default GuestSelector;
