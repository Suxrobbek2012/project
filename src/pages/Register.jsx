import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaLock, FaEye, FaEyeSlash, FaUserPlus } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { useLang } from '../hooks/useLang';
import { validateRegisterForm } from '../utils/validation';
import { translations as T } from '../i18n/translations';
import Button from '../components/common/Button';

const Register = () => {
  const navigate     = useNavigate();
  const { register } = useAuth();
  const { t }        = useLang();

  const [formData,    setFormData]    = useState({ name:'', email:'', phone:'', password:'', confirmPassword:'' });
  const [errors,      setErrors]      = useState({});
  const [serverError, setServerError] = useState('');
  const [loading,     setLoading]     = useState(false);
  const [showPwd,     setShowPwd]     = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name])  setErrors(prev => ({ ...prev, [name]: '' }));
    if (serverError)   setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: ve } = validateRegisterForm(formData);
    if (!isValid) { setErrors(ve); return; }
    setLoading(true);
    try {
      await register(formData);
      navigate('/', { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const base = (err) =>
    `w-full bg-surface border rounded-xl py-3 text-text-primary placeholder:text-text-muted transition-all focus:border-accent focus:ring-1 focus:ring-accent/30 ${err ? 'border-error' : 'border-border'}`;

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-24">
      <div className="w-full max-w-md animate-fade-in-up">
        <div className="glass rounded-2xl p-8">

          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
              <FaUserPlus className="text-accent text-2xl" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-text-primary mb-1">{t(T.auth.regTitle)}</h1>
            <p className="text-text-secondary text-sm">{t(T.auth.regSubtitle)}</p>
          </div>

          {serverError && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm animate-fade-in">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Name */}
            <div>
              <label htmlFor="r-name" className="block text-sm font-medium text-text-secondary mb-2">
                {t(T.auth.name)} <span className="text-accent">*</span>
              </label>
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm pointer-events-none z-10" />
                <input id="r-name" type="text" name="name" value={formData.name}
                  onChange={handleChange} placeholder={t(T.auth.namePH)} autoComplete="name"
                  className={`${base(errors.name)} pl-11 pr-4`} />
              </div>
              {errors.name && <p className="mt-1.5 text-sm text-error">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="r-email" className="block text-sm font-medium text-text-secondary mb-2">
                {t(T.auth.email)} <span className="text-accent">*</span>
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm pointer-events-none z-10" />
                <input id="r-email" type="email" name="email" value={formData.email}
                  onChange={handleChange} placeholder="email@example.com" autoComplete="email"
                  className={`${base(errors.email)} pl-11 pr-4`} />
              </div>
              {errors.email && <p className="mt-1.5 text-sm text-error">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="r-phone" className="block text-sm font-medium text-text-secondary mb-2">
                {t(T.auth.phone)} <span className="text-accent">*</span>
              </label>
              <div className="relative">
                <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm pointer-events-none z-10" />
                <input id="r-phone" type="tel" name="phone" value={formData.phone}
                  onChange={handleChange} placeholder={t(T.auth.phonePH)} autoComplete="tel"
                  className={`${base(errors.phone)} pl-11 pr-4`} />
              </div>
              {errors.phone && <p className="mt-1.5 text-sm text-error">{errors.phone}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="r-pwd" className="block text-sm font-medium text-text-secondary mb-2">
                {t(T.auth.password)} <span className="text-accent">*</span>
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm pointer-events-none z-10" />
                <input id="r-pwd" type={showPwd ? 'text' : 'password'} name="password"
                  value={formData.password} onChange={handleChange}
                  placeholder={t(T.auth.passwordPH)} autoComplete="new-password"
                  className={`${base(errors.password)} pl-11 pr-12`} />
                <button type="button" onClick={() => setShowPwd(p => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-accent transition-colors cursor-pointer z-10">
                  {showPwd ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-sm text-error">{errors.password}</p>}
            </div>

            {/* Confirm */}
            <div>
              <label htmlFor="r-confirm" className="block text-sm font-medium text-text-secondary mb-2">
                {t(T.auth.confirmPwd)} <span className="text-accent">*</span>
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm pointer-events-none z-10" />
                <input id="r-confirm" type={showConfirm ? 'text' : 'password'} name="confirmPassword"
                  value={formData.confirmPassword} onChange={handleChange}
                  placeholder={t(T.auth.confirmPH)} autoComplete="new-password"
                  className={`${base(errors.confirmPassword)} pl-11 pr-12`} />
                <button type="button" onClick={() => setShowConfirm(p => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-accent transition-colors cursor-pointer z-10">
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1.5 text-sm text-error">{errors.confirmPassword}</p>}
            </div>

            <div className="pt-1">
              <Button type="submit" fullWidth size="lg" loading={loading} icon={FaUserPlus}>
                {t(T.auth.registerBtn)}
              </Button>
            </div>
          </form>

          <p className="text-center text-text-muted text-sm mt-6">
            {t(T.auth.hasAccount)}{' '}
            <Link to="/login" className="text-accent hover:text-accent-light font-medium transition-colors">
              {t(T.auth.loginBtn)}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Register;
