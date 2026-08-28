import { FaCheckCircle, FaPhone, FaShieldAlt } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';
import Button from '../common/Button';

const PaymentForm = ({ onSubmit, loading }) => {
  const { user } = useAuth();
  const { t, lang } = useLang();

  const confirmLabel = {
    uz: 'Bronni tasdiqlash',
    ru: 'Подтвердить бронирование',
    en: 'Confirm Booking',
  };
  const infoLabel = {
    uz: 'Bron tasdiqlash',
    ru: 'Подтверждение брони',
    en: 'Booking Confirmation',
  };
  const infoDesc = {
    uz: "Bron qilish so'rovingiz qabul qilinadi. Tez orada siz bilan bog'lanamiz.",
    ru: 'Ваш запрос на бронирование будет принят. Мы свяжемся с вами в ближайшее время.',
    en: "Your booking request will be accepted. We'll contact you shortly.",
  };
  const contactLabel = {
    uz: "Qo'ng'iroq qilish",
    ru: 'Позвонить',
    en: 'Call Us',
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    // Pass minimal data without card info
    onSubmit({ cardNumber: '0000000000000000', cardHolder: user?.name || 'Guest' }, user?.id);
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">{infoLabel[lang]}</h3>
      <p className="text-text-secondary text-sm mb-8">{infoDesc[lang]}</p>

      <form onSubmit={handleConfirm} className="max-w-lg space-y-4">

        {/* User info card */}
        <div className="p-5 rounded-2xl bg-surface border border-border space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
              <FaCheckCircle className="text-accent text-lg" />
            </div>
            <div>
              <p className="text-text-primary font-semibold">{user?.name}</p>
              <p className="text-text-muted text-sm">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Phone contact */}
        <div className="flex items-center gap-4 p-4 rounded-xl bg-accent/5 border border-accent/20">
          <FaPhone className="text-accent flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-text-secondary text-xs mb-0.5">{contactLabel[lang]}</p>
            <a href="tel:+998955100005" className="text-accent font-semibold text-sm hover:text-accent-light transition-colors">
              +998 95 510 00 05
            </a>
          </div>
        </div>

        {/* Security note */}
        <div className="flex items-center gap-2 p-3 rounded-xl bg-surface text-text-muted text-xs">
          <FaShieldAlt className="text-accent flex-shrink-0" />
          <span>{t(T.booking.secure)}</span>
        </div>

        <Button type="submit" fullWidth size="lg" loading={loading} icon={FaCheckCircle}>
          {confirmLabel[lang]}
        </Button>
      </form>
    </div>
  );
};

export default PaymentForm;
