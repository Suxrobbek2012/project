import { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const contactInfo = [
  {
    icon: FaMapMarkerAlt,
    title: 'Manzil',
    value: 'Toshkent sh., Amir Temur ko\'chasi, 123',
    href: null,
  },
  {
    icon: FaPhone,
    title: 'Telefon',
    value: '+998 90 123 45 67',
    href: 'tel:+998901234567',
  },
  {
    icon: FaEnvelope,
    title: 'Email',
    value: 'info@grandhotelsouth.uz',
    href: 'mailto:info@grandhotelsouth.uz',
  },
  {
    icon: FaClock,
    title: 'Ish vaqti',
    value: '24/7 — Doimo ochiq',
    href: null,
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // NUR will connect real submission logic
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <main>
      {/* Page Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary" />
        <div className="relative container-custom text-center z-10">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3 animate-fade-in-down">
            Aloqa
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-4 animate-fade-in-up">
            Biz bilan <span className="text-gradient-gold">Bog'laning</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto animate-fade-in-up stagger-2">
            Savollaringiz bormi? Biz sizga yordam berishdan mamnunmiz
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 animate-fade-in-left">
              <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
                Aloqa ma'lumotlari
              </p>
              <h2 className="section-title text-text-primary mb-6">
                Bog'lanish <span className="text-gradient-gold">Yo'llari</span>
              </h2>
              <p className="text-text-secondary mb-8 leading-relaxed">
                Biz bilan istalgan vaqtda bog'lanishingiz mumkin.
                Jamoamiz sizning barcha savollaringizga javob berishga tayyor.
              </p>

              <div className="space-y-5">
                {contactInfo.map((info, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-border hover:border-accent/20 transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="text-accent" />
                    </div>
                    <div>
                      <p className="text-text-muted text-sm mb-0.5">{info.title}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-text-primary font-medium hover:text-accent transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-text-primary font-medium">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 animate-fade-in-right">
              <div className="glass rounded-2xl p-6 md:p-8">
                {submitted ? (
                  <div className="text-center py-12 animate-scale-in">
                    <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                      <FaCheckCircle className="text-success text-4xl" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-text-primary mb-3">
                      Xabar yuborildi!
                    </h3>
                    <p className="text-text-secondary max-w-md mx-auto mb-6">
                      Rahmat! Sizning xabaringiz muvaffaqiyatli yuborildi.
                      Biz tez orada siz bilan bog'lanamiz.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
                      }}
                    >
                      Yangi xabar yuborish
                    </Button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-semibold text-text-primary mb-6">
                      Xabar yuborish
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-1">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                        <Input
                          label="Ism"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Ismingizni kiriting"
                          required
                        />
                        <Input
                          label="Email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="email@example.com"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                        <Input
                          label="Telefon"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+998 90 123 45 67"
                        />
                        <Input
                          label="Mavzu"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="Xabar mavzusi"
                        />
                      </div>
                      <div className="mb-4">
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium text-text-secondary mb-2"
                        >
                          Xabar <span className="text-accent ml-1">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Xabaringizni yozing..."
                          rows={5}
                          required
                          className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary placeholder-text-muted transition-all duration-300 focus:border-accent focus:ring-1 focus:ring-accent/30 resize-none"
                        />
                      </div>
                      <Button
                        type="submit"
                        icon={FaPaperPlane}
                        iconPosition="right"
                        loading={loading}
                        fullWidth
                        size="lg"
                      >
                        Xabar yuborish
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="pb-16">
        <div className="container-custom">
          <div className="rounded-2xl overflow-hidden border border-border h-[400px]">
            <iframe
              title="Grand Hotel South joylashuvi"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.254462740463!2d69.27916!3d41.31159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa5cb98!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1704067200000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.95) contrast(0.9)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
