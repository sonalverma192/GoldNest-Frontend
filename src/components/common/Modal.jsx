import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const getSizeWidth = () => {
    switch (size) {
      case 'sm':
        return '400px';
      case 'lg':
        return '800px';
      case 'xl':
        return '1100px';
      case 'md':
      default:
        return '600px';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center px-3"
          style={{ zIndex: 1100 }}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="position-absolute w-100 h-100 top-0 start-0"
            style={{ backgroundColor: 'var(--modal-overlay)', backdropFilter: 'blur(8px)' }}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className="position-relative w-100 glass-card d-flex flex-column"
            style={{
              maxWidth: getSizeWidth(),
              maxHeight: '90vh',
              backgroundColor: 'var(--modal-bg)',
              border: '1px solid var(--border-light)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div
              className="d-flex justify-content-between align-items-center px-4 py-3"
              style={{ borderBottom: '1px solid var(--border-light)' }}
            >
              <h5 className="m-0 font-weight-bold" style={{ fontSize: '1.1rem', letterSpacing: '0.02em', color: 'var(--text-primary)' }}>
                {title}
              </h5>
              <button
                onClick={onClose}
                className="btn btn-link text-secondary p-1 border-0"
                style={{
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-primary)',
                  transition: 'var(--transition-smooth)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 overflow-y-auto flex-grow-1" style={{ color: 'var(--text-secondary)' }}>
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
