import React from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchBox = ({ value, onChange, placeholder = 'Search...' }) => {
  return (
    <div className="position-relative w-100">
      <div className="input-group">
        <span
          className="input-group-text border-0"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            color: '#94a3b8',
            borderRadius: '10px 0 0 10px',
          }}
        >
          <FiSearch size={18} />
        </span>
        <input
          type="text"
          className="form-control border-0 py-2"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            color: '#f8fafc',
            fontSize: '0.9rem',
            borderRadius: '0 10px 10px 0',
          }}
        />
      </div>
    </div>
  );
};

export default SearchBox;
