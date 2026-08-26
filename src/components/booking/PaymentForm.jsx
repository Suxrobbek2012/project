import { useState } from 'react';
import { FaCreditCard, FaUser, FaCalendarAlt, FaLock, FaShieldAlt } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { validatePaymentForm } from '../../utils/validation';
import Button from '../common/Button';

const PaymentForm = ({ onSubmit, loading }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    let { name, value } = e.target;

    // Format card number
    if (name === 'cardNumber') {
      value = value.replace(/\D/g, '').substring(0, 16);
      value = value.replace(/(\d{4})/g, '$1 ').trim();
    }

    // Format expiry date
    if (name === 'expiryDate') {
      value = value.replace(/\D/g, '').substring(0, 4);
      if (value.length > 2) {
        value = value.substring(0, 2) + '/' + value.substring(2);
      }
    }

    // Format CVV
    if (name === 'cvv') {
      value = value.replace(/\D/g, '').substring(0, 4);
    }

    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validatePaymentForm(formData);

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    onSubmit(formData, user?.id);
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">To'lov ma'lumotlari</h3>
      <p className="text-text-secondary text-sm mb-6">Karta ma'lumotlarini kiriting</p>

      <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
        {/* Card Number */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
            <FaCreditCard className="text-accent text-xs" />
            Karta raqami
          </label>
          <input
            type="text"
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
            placeholder="0000 0000 0000 0000"
            className={`w-full bg-surface border rounded-xl px-4 py-3 text-text-primary placeholder-text-muted focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all ${
              errors.cardNumber ? 'border-error' : 'border-border'
            }`}
          />
          {errors.cardNumber && <p className="mt-1 text-sm text-error">{errors.cardNumber}</p>}
        </div>

        {/* Card Holder */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
            <FaUser className="text-accent text-xs" />
            Karta egasi
          </label>
          <input
            type="text"
            name="cardHolder"
            value={formData.cardHolder}
            onChange={handleChange}
            placeholder="AZIZ KARIMOV"
            className={`w-full bg-surface border rounded-xl px-4 py-3 text-text-primary placeholder-text-muted focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all uppercase ${
              errors.cardHolder ? 'border-error' : 'border-border'
            }`}
          />
          {errors.cardHolder && <p className="mt-1 text-sm text-error">{errors.cardHolder}</p>}
        </div>

        {/* Expiry & CVV */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaCalendarAlt className="text-accent text-xs" />
              Muddat
            </label>
            <input
              type="text"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              placeholder="OO/YY"
              className={`w-full bg-surface border rounded-xl px-4 py-3 text-text-primary placeholder-text-muted focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all ${
                errors.expiryDate ? 'border-error' : 'border-border'
              }`}
            />
            {errors.expiryDate && <p className="mt-1 text-sm text-error">{errors.expiryDate}</p>}
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-2">
              <FaLock className="text-accent text-xs" />
              CVV
            </label>
            <input
              type="password"
              name="cvv"
              value={formData.cvv}
              onChange={handleChange}
              placeholder="•••"
              className={`w-full bg-surface border rounded-xl px-4 py-3 text-text-primary placeholder-text-muted focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all ${
                errors.cvv ? 'border-error' : 'border-border'
              }`}
            />
            {errors.cvv && <p className="mt-1 text-sm text-error">{errors.cvv}</p>}
          </div>
        </div>

        {/* Security Info */}
        <div className="flex items-center gap-2 p-3 rounded-xl bg-accent/5 text-text-muted text-xs">
          <FaShieldAlt className="text-accent" />
          <span>Sizning ma'lumotlaringiz 256-bit SSL shifrlash bilan himoyalangan</span>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          fullWidth
          size="lg"
          loading={loading}
          icon={FaLock}
        >
          To'lovni amalga oshirish
        </Button>
      </form>
    </div>
  );
};

export default PaymentForm;
