import { FaInbox } from 'react-icons/fa';
import Button from './Button';

const EmptyState = ({
  icon: Icon = FaInbox,
  title = 'No results found',
  description = 'There is nothing here yet.',
  action,
  actionLabel,
  className = '',
}) => (
  <div className={`flex flex-col items-center justify-center py-20 px-4 text-center ${className}`}>
    <div className="w-16 h-16 rounded-2xl bg-[#F2F0EB] flex items-center justify-center mb-5">
      <Icon className="text-2xl text-[#9A9A9A]" />
    </div>
    <h3 className="text-lg font-semibold text-[#171717] mb-2">{title}</h3>
    <p className="text-[#6B6B6B] text-sm max-w-sm mb-6 leading-relaxed">{description}</p>
    {action && actionLabel && (
      <Button variant="outline" size="sm" onClick={action}>
        {actionLabel}
      </Button>
    )}
  </div>
);

export default EmptyState;
