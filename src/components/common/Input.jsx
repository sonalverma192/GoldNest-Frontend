import React from 'react';

const Input = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  required = false, 
  icon, 
  className = '',
  ...rest
}) => {
  return (
    <div className={`mb-3 ${className}`}>
      {label && (
        <label className="form-label text-secondary" style={{ fontSize: '0.85rem', fontWeight: 500 }}>
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      <div className="input-group">
        {icon && (
          <span
            className="input-group-text border-0"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8' }}
          >
            {icon}
          </span>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="form-control form-input border-0"
          {...rest}
        />
      </div>
    </div>
  );
};

export default Input;
