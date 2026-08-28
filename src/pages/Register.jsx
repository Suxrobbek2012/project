import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaLock, FaUserPlus } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { validateRegisterForm } from '../utils/validation';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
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
    const { isValid, errors: formErrors } = validateRegisterForm(form);
    if (!isValid) { setErrors(formErrors); return; }

    setLoading(true);
    setServerError('');
    try {
      await register(form);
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
              <h1 className="font-serif text-3xl font-bold text-text-primary mb-2">Ro'yxatdan O'ting</h1>
              <p className="text-text-secondary text-sm">Yangi hisob yarating</p>
            </div>

            {serverError && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm animate-fade-in">
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <Input label="Ism Familiya" type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="Ismingizni kiriting" icon={FaUser} error={errors.name} required />
              <Input label="Email" type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="email@example.com" icon={FaEnvelope} error={errors.email} required />
              <Input label="Telefon" type="tel" name="phone" value={form.phone} onChange={handleChange}
                placeholder="+998 90 000 00 00" icon={FaPhone} error={errors.phone} required />
              <Input label="Parol" type="password" name="password" value={form.password} onChange={handleChange}
                placeholder="Kamida 6 ta belgi" icon={FaLock} error={errors.password} required />
              <Input label="Parolni tasdiqlang" type="password" name="confirmPassword" value={form.confirmPassword}
                onChange={handleChange} placeholder="Parolni takrorlang" icon={FaLock} error={errors.confirmPassword} required />

              <Button type="submit" loading={loading} fullWidth size="lg" icon={FaUserPlus} className="mt-2">
                Ro'yxatdan o'tish
              </Button>
            </form>

            <p className="text-center text-text-secondary text-sm mt-6">
              Hisobingiz bormi?{' '}
              <Link to="/login" className="text-accent hover:underline font-medium">
                Kirish
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Register;
