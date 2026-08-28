import { Link } from 'react-router-dom';
import { FaHome, FaBed } from 'react-icons/fa';
import Button from '../components/common/Button';
import { useLang } from '../hooks/useLang';
import { translations as T } from '../i18n/translations';

const NotFound = () => {
  const { t } = useLang();

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-24">
      <div className="text-center animate-fade-in-up max-w-lg">
        {/* 404 */}
        <div className="relative mb-6">
          <p className="text-[160px] font-serif font-bold leading-none text-surface-light select-none">
            {t(T.notFound.code)}
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-2xl bg-accent/10 flex items-center justify-center">
              <FaBed className="text-accent text-4xl" />
            </div>
          </div>
        </div>

        <h1 className="font-serif text-3xl md:text-4xl font-bold text-text-primary mb-4">
          {t(T.notFound.title)}
        </h1>
        <p className="text-text-secondary text-lg mb-10 leading-relaxed">
          {t(T.notFound.subtitle)}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/">
            <Button size="lg" icon={FaHome}>{t(T.notFound.goHome)}</Button>
          </Link>
          <Link to="/rooms">
            <Button variant="outline" size="lg" icon={FaBed} iconPosition="right">
              {t(T.notFound.goRooms)}
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
