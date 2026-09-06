import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaHotel } from 'react-icons/fa';
import { useAdmin } from '../../hooks/useAdmin';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { adminLogin } = useAdmin();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');	const handleSubmit = async (e) => {
		e.preventDefault();
		setError('');
		setLoading(true);

		try {
			await adminLogin(formData.email.trim(), formData.password);
			navigate('/admin/dashboard', { replace: true });
		} catch (err) {
			setError(err.message || 'Kirishda xatolik yuz berdi');
		} finally {
			setLoading(false);
		}
	};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-primary-dark to-primary p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-accent/10 border-2 border-accent/30 mb-4">
            <FaHotel className="text-4xl text-accent" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-text-primary mb-2">
            South Hotel <span className="text-accent">Admin</span>
          </h1>
          <p className="text-text-muted text-sm">Admin Panel Management System</p>
        </div>

        {/* Login Form */}
        <div className="glass rounded-2xl p-8 border border-border">
          <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">Admin Login</h2>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              icon={FaEnvelope}
              placeholder="admin@southhotel.uz"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              icon={FaLock}
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              rightIcon={showPassword ? FaEyeSlash : FaEye}
              onRightIconClick={() => setShowPassword(!showPassword)}
              required
            />

            <Button
              type="submit"
              fullWidth
              size="lg"
              loading={loading}
              disabled={loading}
            >
              {loading ? 'Kirish...' : 'Login'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border/30">		<p className="text-center text-text-muted text-xs">
			Admin hisobingiz bilan kiring
		</p>
		</div>
        </div>

        {/* Footer */}
        <p className="text-center text-text-muted text-sm mt-6">
          © 2026 South Hotel Tashkent. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
