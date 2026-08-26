import { FaInbox } from 'react-icons/fa';
import Button from './Button';

const EmptyState = ({
  icon: Icon = FaInbox,
  title = 'Ma\'lumot topilmadi',
  description = 'Hozircha hech qanday ma\'lumot yo\'q.',
  action,
  actionLabel,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className}`}>
      <div className="w-20 h-20 rounded-2xl bg-surface-light flex items-center justify-center mb-6">
        <Icon className="text-3xl text-text-muted" />
      </div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">{title}</h3>
      <p className="text-text-secondary max-w-md mb-6">{description}</p>
      {action && actionLabel && (
        <Button onClick={action} variant="outline" size="sm">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
