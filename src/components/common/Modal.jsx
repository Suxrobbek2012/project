import { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-overlay" />

      {/* Modal Content */}
      <div
        className={`relative ${sizeClasses[size]} w-full glass rounded-2xl animate-scale-in`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h3 className="text-xl font-serif font-bold text-text-primary">{title}</h3>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-surface-light transition-all cursor-pointer"
            >
              <FaTimes />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="p-6">{children}</div>

        {/* Close button if no title */}
        {!title && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-text-muted hover:text-accent hover:bg-surface-light transition-all cursor-pointer"
          >
            <FaTimes />
          </button>
        )}
      </div>
    </div>
  );
};

export default Modal;
