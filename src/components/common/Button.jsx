import { FaSpinner } from 'react-icons/fa';

const variants = {
  primary:   'bg-[#171717] text-white hover:bg-[#2a2a2a] shadow-sm hover:shadow-md',
  secondary: 'bg-white text-[#171717] border border-[#E8E5DF] hover:border-[#B89B5E] hover:bg-[#F8F7F4] shadow-sm',
  outline:   'border-2 border-[#B89B5E] text-[#B89B5E] hover:bg-[#B89B5E] hover:text-white',
  ghost:     'text-[#B89B5E] hover:bg-[#B89B5E]/10',
  gold:      'bg-[#B89B5E] text-white hover:bg-[#9A8048] shadow-sm hover:shadow-md',
  danger:    'bg-[#B84A4A] text-white hover:bg-[#9A3A3A] shadow-sm',
};

const sizes = {
  sm: { padding: 'px-4 py-2',   text: 'text-sm',  radius: 'rounded-lg',  gap: 'gap-1.5' },
  md: { padding: 'px-5 py-2.5', text: 'text-sm',  radius: 'rounded-xl',  gap: 'gap-2'   },
  lg: { padding: 'px-7 py-3',   text: 'text-base', radius: 'rounded-xl', gap: 'gap-2'   },
  xl: { padding: 'px-9 py-4',   text: 'text-lg',  radius: 'rounded-2xl', gap: 'gap-3'   },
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
  const s = sizes[size] || sizes.md;

  const base = [
    'inline-flex items-center justify-center leading-none',
    'font-medium whitespace-nowrap select-none',
    'transition-all duration-200',
    'cursor-pointer',
    'active:scale-[0.97]',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B5E]',
    s.padding,
    s.text,
    s.radius,
    s.gap,
    variants[variant] || variants.primary,
    fullWidth ? 'w-full' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={base}
      {...props}
    >
      {loading ? (
        <FaSpinner className="animate-spin shrink-0" style={{ fontSize: '1em' }} />
      ) : (
        <>
          {Icon && iconPosition === 'left' && (
            <Icon className="shrink-0" style={{ fontSize: '0.9em' }} />
          )}
          {children}
          {Icon && iconPosition === 'right' && (
            <Icon className="shrink-0" style={{ fontSize: '0.9em' }} />
          )}
        </>
      )}
    </button>
  );
};

export default Button;
