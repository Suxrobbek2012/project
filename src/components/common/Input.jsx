import { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  error,
  icon: Icon,
  required = false,
  disabled = false,
  className = '',
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-[#4B4B4B] mb-1.5"
        >
          {label}
          {required && <span className="text-[#B89B5E] ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9A9A] pointer-events-none">
            <Icon className="text-sm" />
          </div>
        )}
        <input
          id={name}
          type={inputType}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={[
            'w-full bg-white border rounded-xl px-4 py-2.5 text-[#171717] text-sm placeholder-[#9A9A9A]',
            'transition-all duration-200',
            'focus:border-[#B89B5E] focus:ring-2 focus:ring-[#B89B5E]/15',
            Icon ? 'pl-10' : '',
            isPassword ? 'pr-10' : '',
            error ? 'border-[#B84A4A] bg-[#B84A4A]/5' : 'border-[#E8E5DF]',
            disabled ? 'opacity-50 cursor-not-allowed bg-[#F8F7F4]' : '',
          ].join(' ')}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9A9A9A] hover:text-[#B89B5E] transition-colors cursor-pointer"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <FaEyeSlash className="text-sm" /> : <FaEye className="text-sm" />}
          </button>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-[#B84A4A] animate-fade-in">{error}</p>
      )}
    </div>
  );
};

export default Input;
