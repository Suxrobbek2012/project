import { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import Button from '../components/common/Button';
import { useLang } from '../hooks/useLang';
import { translations as T } from '../i18n/translations';

const Contact = () => {
  const { t } = useLang();

  const [formData, setFormData] = useState({ name:'', email:'', phone:'', subject:'', message:'' });
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1000);
  };

  const contactItems = [
    { icon: FaMapMarkerAlt, title: t(T.contactPage.address),   value: t(T.contactPage.addressVal), href: null },
    { 
      icon: FaPhone, 
      title: t(T.contactPage.phone), 
      value: [t(T.contactPage.phone1), t(T.contactPage.phone2)], 
      href: null,
      isMultiple: true
    },
    { icon: FaEnvelope,     title: t(T.contactPage.email),     value: 'southhotel01@gmail.com',      href: 'mailto:southhotel01@gmail.com' },
    { icon: FaClock,        title: t(T.contactPage.workHours), value: t(T.contactPage.workHoursVal), href: null },
  ];

  const inputCls = 'w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted transition-all focus:border-accent focus:ring-1 focus:ring-accent/30';
  const labelCls = 'block text-sm font-medium text-text-secondary mb-2';

  return (
    <main>
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&auto=format&fit=crop)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary" />
        <div className="relative container-custom text-center z-10">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3 animate-fade-in-down">{t(T.contactPage.tag)}</p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-4 animate-fade-in-up">
            {t(T.contactPage.title1)} <span className="text-gradient-gold">{t(T.contactPage.title2)}</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto animate-fade-in-up stagger-2">{t(T.contactPage.subtitle)}</p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Info */}
            <div className="lg:col-span-2 animate-fade-in-left">
              <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">{t(T.contactPage.infoTag)}</p>
              <h2 className="section-title text-text-primary mb-6">
                {t(T.contactPage.infoTitle1)} <span className="text-gradient-gold">{t(T.contactPage.infoTitle2)}</span>
              </h2>
              <p className="text-text-secondary mb-8 leading-relaxed">{t(T.contactPage.infoDesc)}</p>

              <div className="space-y-4">
                {contactItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-border hover:border-accent/20 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-text-muted text-sm mb-0.5">{item.title}</p>
                      {item.isMultiple ? (
                        <div className="flex flex-col gap-1">
                          {item.value.map((phone, idx) => (
                            <a key={idx} href={`tel:${phone.replace(/\s/g, '')}`} className="text-text-primary font-medium hover:text-accent transition-colors">
                              {phone}
                            </a>
                          ))}
                        </div>
                      ) : item.href ? (
                        <a href={item.href} className="text-text-primary font-medium hover:text-accent transition-colors break-all">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-text-primary font-medium break-words">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 animate-fade-in-right">
              <div className="glass rounded-2xl p-6 md:p-8">
                {submitted ? (
                  <div className="text-center py-12 animate-scale-in">
                    <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                      <FaCheckCircle className="text-success text-4xl" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-text-primary mb-3">{t(T.contactPage.successTitle)}</h3>
                    <p className="text-text-secondary max-w-md mx-auto mb-6">{t(T.contactPage.successMsg)}</p>
                    <Button variant="outline" onClick={() => { setSubmitted(false); setFormData({ name:'',email:'',phone:'',subject:'',message:'' }); }}>
                      {t(T.contactPage.newMessage)}
                    </Button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-semibold text-text-primary mb-6">{t(T.contactPage.formTitle)}</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className={labelCls}>{t(T.contactPage.name)} <span className="text-accent">*</span></label>
                          <input name="name" value={formData.name} onChange={handleChange}
                            placeholder={t(T.contactPage.namePH)} required className={inputCls} />
                        </div>
                        <div>
                          <label className={labelCls}>Email <span className="text-accent">*</span></label>
                          <input type="email" name="email" value={formData.email} onChange={handleChange}
                            placeholder={t(T.contactPage.emailPH)} required className={inputCls} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className={labelCls}>{t(T.contactPage.phone)}</label>
                          <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                            placeholder={t(T.contactPage.phonePH)} className={inputCls} />
                        </div>
                        <div>
                          <label className={labelCls}>{t(T.contactPage.subject)}</label>
                          <input name="subject" value={formData.subject} onChange={handleChange}
                            placeholder={t(T.contactPage.subjectPH)} className={inputCls} />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="message" className={labelCls}>
                          {t(T.contactPage.message)} <span className="text-accent">*</span>
                        </label>
                        <textarea id="message" name="message" value={formData.message} onChange={handleChange}
                          placeholder={t(T.contactPage.messagePH)} rows={5} required
                          className={`${inputCls} resize-none`} />
                      </div>
                      <Button type="submit" icon={FaPaperPlane} iconPosition="right" loading={loading} fullWidth size="lg">
                        {t(T.contactPage.send)}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16">
        <div className="container-custom">
          <div className="relative rounded-2xl overflow-hidden border-2 border-accent shadow-xl h-[500px] group">
            <iframe
              title={t(T.contactPage.mapTitle)}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.6157771848556!2d69.22550087678424!3d41.25783007133197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38aef57486495555%3A0x9bf7b9683a316fa1!2sSouth%20Hotel!5e0!3m2!1sen!2s!4v1704067200000!5m2!1sen!2s"
              width="100%" height="100%"
              style={{ border: 0 }}
              allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Fullscreen Button */}
            <a
              href="https://www.google.com/maps/place/South+Hotel/@41.2578305,69.227718,17z/data=!3m1!4b1!4m9!3m8!1s0x38aef57486495555:0x9bf7b9683a316fa1!5m2!4m1!1i2!8m2!3d41.2578305!4d69.227718!16s%2Fg%2F11jvljtdnj?hl=en&entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 z-10 px-5 py-3 bg-accent text-primary-dark font-semibold rounded-xl shadow-lg hover:bg-accent-light hover:shadow-xl transition-all duration-300 flex items-center gap-2 opacity-90 hover:opacity-100"
            >
              <FaMapMarkerAlt className="text-lg" />
              <span>Kartani ochish</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
