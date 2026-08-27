import { FaSpinner } from 'react-icons/fa';

const variants = {
  primary: 'bg-gradient-to-r from-accent-dark via-accent to-accent-light text-primary-dark font-semibold hover:shadow-lg hover:shadow-accent/20',
  secondary: 'bg-surface-light text-text-primary border border-border hover:bg-surface-lighter hover:border-accent/30',
  outline: 'bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-primary-dark',
  ghost: 'bg-transparent text-accent hover:bg-accent/10',
  danger: 'bg-gradient-to-r from-red-600 to-red-500 text-white hover:shadow-lg hover:shadow-red-500/20',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  onClick,
  type = 'button',
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 whitespace-nowrap overflow-hidden';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {loading ? (
        <FaSpinner className="animate-spin" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="text-[1.1em]" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="text-[1.1em]" />}
        </>
      )}
    </button>
  );
};

export default Button;
