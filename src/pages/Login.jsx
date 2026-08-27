// This page will be implemented by NUR (authentication logic)
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const Login = () => {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-md w-full glass rounded-2xl p-8 animate-fade-in-up">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-text-primary mb-2">Kirish</h1>
          <p className="text-text-secondary text-sm">
            Hisobingizga kirish uchun ma'lumotlaringizni kiriting
          </p>
        </div>
        <p className="text-text-muted text-center text-sm py-8">
          Bu sahifa NUR tomonidan implement qilinadi.
        </p>
        <div className="text-center">
          <Link to="/">
            <Button variant="outline">Bosh sahifaga qaytish</Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Login;
