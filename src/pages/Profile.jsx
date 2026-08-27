// This page will be implemented by NUR (profile/auth logic)
import { Link } from 'react-router-dom';
import { FaUser } from 'react-icons/fa';
import Button from '../components/common/Button';

const Profile = () => {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-lg w-full glass rounded-2xl p-8 animate-fade-in-up">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
            <FaUser className="text-accent text-3xl" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-text-primary mb-2">Profil</h1>
          <p className="text-text-secondary text-sm">
            Shaxsiy ma'lumotlar va bronlashlar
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

export default Profile;
