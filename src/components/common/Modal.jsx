import { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

const sizes = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
};

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#171717]/60 backdrop-blur-sm" />

      {/* Panel */}
      <div
        className={`relative ${sizes[size]} w-full bg-white rounded-2xl shadow-xl border border-[#E8E5DF] animate-scale-in`}
        onClick={e => e.stopPropagation()}
      >
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E5DF]">
            <h3 className="font-serif text-lg font-semibold text-[#171717]">{title}</h3>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#9A9A9A] hover:text-[#171717] hover:bg-[#F2F0EB] transition-colors cursor-pointer"
              aria-label="Close"
            >
              <FaTimes className="text-sm" />
            </button>
          </div>
        )}
        {!title && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-[#9A9A9A] hover:text-[#171717] hover:bg-[#F2F0EB] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <FaTimes className="text-sm" />
          </button>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
