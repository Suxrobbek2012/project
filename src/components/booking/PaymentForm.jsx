import { useState } from 'react';
import { FaCreditCard, FaUser, FaCalendarAlt, FaLock, FaShieldAlt } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { useLang } from '../../hooks/useLang';
import { validatePaymentForm } from '../../utils/validation';
import { translations as T } from '../../i18n/translations';
import Button from '../common/Button';

const PaymentForm = ({ onSubmit, loading }) => {
  const { user } = useAuth();
  const { t }    = useLang();

  const [formData, setFormData] = useState({ cardNumber:'', cardHolder:'', expiryDate:'', cvv:'' });
  const [errors,   setErrors]   = useState({});

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === 'cardNumber') {
      value = value.replace(/\D/g, '').substring(0, 16);
      value = value.replace(/(\d{4})/g, '$1 ').trim();
    }
    if (name === 'expiryDate') {
      value = value.replace(/\D/g, '').substring(0, 4);
      if (value.length > 2) value = value.substring(0,2) + '/' + value.substring(2);
    }
    if (name === 'cvv') value = value.replace(/\D/g, '').substring(0, 4);

    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, errors: ve } = validatePaymentForm(formData);
    if (!isValid) { setErrors(ve); return; }
    onSubmit(formData, user?.id);
  };

  const base = (err) =>
    `w-full bg-surface border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all ${err ? 'border-error' : 'border-border'}`;

  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">{t(T.booking.payTitle)}</h3>
      <p className="text-text-secondary text-sm mb-6">{t(T.booking.paySubtitle)}</p>

      <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
        {/* Card number */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
            <FaCreditCard className="text-accent text-xs" /> {t(T.booking.cardNumber)}
          </label>
          <input type="text" name="cardNumber" value={formData.cardNumber}
            onChange={handleChange} placeholder="0000 0000 0000 0000"
            className={base(errors.cardNumber)} />
          {errors.cardNumber && <p className="mt-1 text-sm text-error">{errors.cardNumber}</p>}
        </div>

        {/* Card holder */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
            <FaUser className="text-accent text-xs" /> {t(T.booking.cardHolder)}
          </label>
          <input type="text" name="cardHolder" value={formData.cardHolder}
            onChange={handleChange} placeholder="AZIZ KARIMOV"
            className={`${base(errors.cardHolder)} uppercase`} />
          {errors.cardHolder && <p className="mt-1 text-sm text-error">{errors.cardHolder}</p>}
        </div>

        {/* Expiry + CVV */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaCalendarAlt className="text-accent text-xs" /> {t(T.booking.expiry)}
            </label>
            <input type="text" name="expiryDate" value={formData.expiryDate}
              onChange={handleChange} placeholder="OO/YY"
              className={base(errors.expiryDate)} />
            {errors.expiryDate && <p className="mt-1 text-sm text-error">{errors.expiryDate}</p>}
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaLock className="text-accent text-xs" /> {t(T.booking.cvv)}
            </label>
            <input type="password" name="cvv" value={formData.cvv}
              onChange={handleChange} placeholder="•••"
              className={base(errors.cvv)} />
            {errors.cvv && <p className="mt-1 text-sm text-error">{errors.cvv}</p>}
          </div>
        </div>

        {/* SSL note */}
        <div className="flex items-center gap-2 p-3 rounded-xl bg-accent/5 text-text-muted text-xs">
          <FaShieldAlt className="text-accent flex-shrink-0" />
          <span>{t(T.booking.secure)}</span>
        </div>

        <Button type="submit" fullWidth size="lg" loading={loading} icon={FaLock}>
          {t(T.booking.payBtn)}
        </Button>
      </form>
    </div>
  );
};

export default PaymentForm;
