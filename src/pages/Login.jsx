import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaSignInAlt } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { validateLoginForm } from '../utils/validation';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: formErrors } = validateLoginForm(form);
    if (!isValid) { setErrors(formErrors); return; }

    setLoading(true);
    setServerError('');
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 min-h-screen flex items-center">
        <div className="container-custom max-w-md mx-auto">
          <div className="glass rounded-2xl p-8 animate-scale-in">
            <div className="text-center mb-8">
              <img src="/logo.svg" alt="Grand Hotel Saryo" className="h-12 mx-auto mb-5" />
              <h1 className="font-serif text-3xl font-bold text-text-primary mb-2">Xush Kelibsiz</h1>
              <p className="text-text-secondary text-sm">Hisobingizga kiring</p>
            </div>

            {serverError && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm animate-fade-in">
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <Input
                label="Email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="email@example.com"
                icon={FaEnvelope}
                error={errors.email}
                required
              />
              <Input
                label="Parol"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Parolingizni kiriting"
                icon={FaLock}
                error={errors.password}
                required
              />

              <Button type="submit" loading={loading} fullWidth size="lg" icon={FaSignInAlt} className="mt-2">
                Kirish
              </Button>
            </form>

            <p className="text-center text-text-secondary text-sm mt-6">
              Hisobingiz yo'qmi?{' '}
              <Link to="/register" className="text-accent hover:underline font-medium">
                Ro'yxatdan o'ting
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Login;
