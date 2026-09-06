import { useState } from 'react';
import { useBooking } from '../../hooks/useBooking';
import { useLang } from '../../hooks/useLang';
import { translations as T } from '../../i18n/translations';
import DateSelector from './DateSelector';
import GuestSelector from './GuestSelector';
import BookingSummary from './BookingSummary';
import PaymentForm from './PaymentForm';
import Button from '../common/Button';
import { FaArrowRight, FaArrowLeft, FaCheck } from 'react-icons/fa';

const CONFIRM_STEP = {
  uz: 'Tasdiqlash',
  ru: 'Подтверждение',
  en: 'Confirm',
};

const BookingForm = ({ room, onComplete }) => {
  const { t, lang } = useLang();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading,     setLoading]     = useState(false);
  const { booking, setDates, setGuests, setSpecialRequests, confirmBooking } = useBooking();

  const steps = [
    t(T.booking.step1),
    t(T.booking.step2),
    t(T.booking.step3),
    CONFIRM_STEP[lang] || CONFIRM_STEP.uz,
  ];

  const goNext = () => setCurrentStep(p => Math.min(p + 1, steps.length - 1));
  const goBack = () => setCurrentStep(p => Math.max(p - 1, 0));

  const handlePayment = async (paymentData, userId) => {
    setLoading(true);
    try {
      const result = await confirmBooking(paymentData, userId);
      onComplete(result);
    } catch (err) {
      console.error('Booking error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Steps */}
      <div className="flex items-center justify-between mb-10">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                i < currentStep   ? 'bg-accent text-primary-dark' :
                i === currentStep ? 'bg-accent/20 text-accent border-2 border-accent' :
                'bg-surface-light text-text-muted border border-border'
              }`}>
                {i < currentStep ? <FaCheck className="text-xs" /> : i + 1}
              </div>
              <p className={`text-xs mt-2 hidden sm:block whitespace-nowrap ${i <= currentStep ? 'text-accent' : 'text-text-muted'}`}>
                {step}
              </p>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-3 transition-all ${i < currentStep ? 'bg-accent' : 'bg-border'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="animate-fade-in min-h-[300px]">
        {currentStep === 0 && <DateSelector checkIn={booking.checkIn} checkOut={booking.checkOut} onDateChange={setDates} />}
        {currentStep === 1 && <GuestSelector adults={booking.adults} childrenCount={booking.children} maxCapacity={room.capacity} onGuestsChange={setGuests} />}
        {currentStep === 2 && <BookingSummary room={room} specialRequests={booking.specialRequests} onSpecialRequestsChange={setSpecialRequests} />}
        {currentStep === 3 && <PaymentForm onSubmit={handlePayment} loading={loading} />}
      </div>

      {/* Nav buttons */}
      {currentStep < 3 && (
        <div className="flex justify-between mt-8 pt-6 border-t border-border">
          <Button variant="ghost" icon={FaArrowLeft} onClick={goBack} disabled={currentStep === 0}>
            {t(T.booking.prev)}
          </Button>
          <Button icon={FaArrowRight} iconPosition="right" onClick={goNext}>
            {t(T.booking.next)}
          </Button>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
