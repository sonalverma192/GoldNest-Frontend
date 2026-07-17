import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary', 
  disabled = false, 
  className = '' 
}) => {
  const getBtnClass = () => {
    switch (variant) {
      case 'accent':
        return 'btn-gradient-accent';
      case 'outline':
        return 'btn btn-outline-secondary text-white border-light';
      case 'danger':
        return 'btn btn-danger border-0';
      case 'primary':
      default:
        return 'btn-gradient';
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${getBtnClass()} ${className}`}
      style={{ minWidth: '100px' }}
    >
      {children}
    </button>
  );
};

export default Button;
