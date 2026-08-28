import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaSignInAlt } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { useLang } from '../hooks/useLang';
import { validateLoginForm } from '../utils/validation';
import { translations as T } from '../i18n/translations';
import Button from '../components/common/Button';

const Login = () => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { login } = useAuth();
  const { t }     = useLang();
  const from      = location.state?.from || '/';

  const [formData,     setFormData]     = useState({ email: '', password: '' });
  const [errors,       setErrors]       = useState({});
  const [serverError,  setServerError]  = useState('');
  const [loading,      setLoading]      = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name])  setErrors(prev => ({ ...prev, [name]: '' }));
    if (serverError)   setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: ve } = validateLoginForm(formData);
    if (!isValid) { setErrors(ve); return; }
    setLoading(true);
    try {
      await login(formData.email, formData.password);
      navigate(from, { replace: true });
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
              <FaSignInAlt className="text-accent text-2xl" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-text-primary mb-1">{t(T.auth.loginTitle)}</h1>
            <p className="text-text-secondary text-sm">{t(T.auth.loginSubtitle)}</p>
          </div>

          {serverError && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm animate-fade-in">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="l-email" className="block text-sm font-medium text-text-secondary mb-2">
                {t(T.auth.email)} <span className="text-accent">*</span>
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm pointer-events-none z-10" />
                <input id="l-email" type="email" name="email" value={formData.email}
                  onChange={handleChange} placeholder="email@example.com" autoComplete="email"
                  className={`${base(errors.email)} pl-11 pr-4`} />
              </div>
              {errors.email && <p className="mt-1.5 text-sm text-error">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="l-pwd" className="block text-sm font-medium text-text-secondary mb-2">
                {t(T.auth.password)} <span className="text-accent">*</span>
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm pointer-events-none z-10" />
                <input id="l-pwd" type={showPassword ? 'text' : 'password'} name="password"
                  value={formData.password} onChange={handleChange} placeholder="••••••••"
                  autoComplete="current-password" className={`${base(errors.password)} pl-11 pr-12`} />
                <button type="button" onClick={() => setShowPassword(p => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-accent transition-colors cursor-pointer z-10"
                  aria-label={showPassword ? t(T.auth.hidePwd) : t(T.auth.showPwd)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-sm text-error">{errors.password}</p>}
            </div>

            <Button type="submit" fullWidth size="lg" loading={loading} icon={FaSignInAlt}>
              {t(T.auth.loginBtn)}
            </Button>
          </form>

          <p className="text-center text-text-muted text-sm mt-6">
            {t(T.auth.noAccount)}{' '}
            <Link to="/register" className="text-accent hover:text-accent-light font-medium transition-colors">
              {t(T.nav.register)}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Login;
