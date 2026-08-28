import { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const contactInfo = [
  {
    icon: FaMapMarkerAlt,
    title: 'Manzil',
    lines: ['Toshkent sh., Amir Temur ko\'chasi, 123', 'O\'zbekiston'],
  },
  {
    icon: FaPhone,
    title: 'Telefon',
    lines: ['+998 90 123 45 67', '+998 71 234 56 78'],
    href: 'tel:+998901234567',
  },
  {
    icon: FaEnvelope,
    title: 'Email',
    lines: ['info@grandhotelsaryo.uz', 'booking@grandhotelsaryo.uz'],
    href: 'mailto:info@grandhotelsaryo.uz',
  },
  {
    icon: FaClock,
    title: 'Ish vaqti',
    lines: ['Resepshion: 24/7', 'Restoran: 07:00 — 23:00'],
  },
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission (NUR can connect real logic)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20">

        {/* Page Header */}
        <div className="relative bg-surface/30 border-b border-border py-16 mb-16">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920"
              alt=""
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-primary" />
          </div>
          <div className="relative container-custom text-center">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2 animate-fade-in-down">
              Bog'lanish
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-text-primary mb-4 animate-fade-in-up">
              Biz Bilan <span className="text-gradient-gold">Muloqot</span>
            </h1>
            <p className="text-text-secondary max-w-xl mx-auto animate-fade-in-up stagger-2">
              Savollaringiz bormi? Biz 24/7 muloqotga tayyormiz.
            </p>
          </div>
        </div>

        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-5 animate-fade-in-left">
              <div className="mb-8">
                <h2 className="font-serif text-3xl font-bold text-text-primary mb-3">
                  Aloqa <span className="text-gradient-gold">Ma'lumotlari</span>
                </h2>
                <p className="text-text-secondary">
                  Har qanday savol yoki taklif uchun murojaat qiling.
                </p>
              </div>

              {contactInfo.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-border hover:border-accent/30 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-accent" />
                  </div>
                  <div>
                    <h4 className="text-text-primary font-semibold text-sm mb-1">{item.title}</h4>
                    {item.lines.map((line, j) => (
                      item.href ? (
                        <a key={j} href={item.href} className="block text-text-secondary text-sm hover:text-accent transition-colors">
                          {line}
                        </a>
                      ) : (
                        <p key={j} className="text-text-secondary text-sm">{line}</p>
                      )
                    ))}
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div className="rounded-xl overflow-hidden border border-border mt-6">
                <div className="bg-surface/60 h-48 flex items-center justify-center">
                  <div className="text-center">
                    <FaMapMarkerAlt className="text-3xl text-accent mx-auto mb-2" />
                    <p className="text-text-secondary text-sm">Toshkent, Amir Temur ko'chasi 123</p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-accent text-xs hover:underline"
                    >
                      Google Maps'da ko'rish →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 animate-fade-in-right">
              <div className="glass rounded-2xl p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-5">
                      <FaCheckCircle className="text-4xl text-accent" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-text-primary mb-3">
                      Xabaringiz yuborildi!
                    </h3>
                    <p className="text-text-secondary mb-6">
                      Tez orada siz bilan bog'lanamiz. Rahmat!
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                    >
                      Yangi xabar
                    </Button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-serif text-2xl font-bold text-text-primary mb-6">
                      Xabar <span className="text-gradient-gold">Yuboring</span>
                    </h3>
                    <form onSubmit={handleSubmit} noValidate>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                        <Input
                          label="Ismingiz"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Ismingizni kiriting"
                          required
                        />
                        <Input
                          label="Telefon"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+998 90 000 00 00"
                        />
                      </div>
                      <Input
                        label="Email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="email@example.com"
                        required
                      />
                      <Input
                        label="Mavzu"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Xabar mavzusi"
                      />
                      <div className="mb-4">
                        <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">
                          Xabar <span className="text-accent">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={5}
                          required
                          placeholder="Xabaringizni yozing..."
                          className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary placeholder-text-muted transition-all duration-300 focus:border-accent focus:ring-1 focus:ring-accent/30 resize-none"
                        />
                      </div>
                      <Button
                        type="submit"
                        loading={loading}
                        fullWidth
                        size="lg"
                        icon={FaPaperPlane}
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
      </main>
      <Footer />
    </>
  );
};

export default Contact;
