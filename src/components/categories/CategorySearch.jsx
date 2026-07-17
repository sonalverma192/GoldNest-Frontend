import React, { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';

const CategorySearch = ({ value, onChange }) => {
  const [innerVal, setInnerVal] = useState(value);

  useEffect(() => {
    setInnerVal(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(innerVal);
    }, 450); // debounce API search hits

    return () => clearTimeout(timer);
  }, [innerVal, onChange]);

  return (
    <div className="input-group w-100" style={{ maxWidth: '340px' }}>
      <span
        className="input-group-text border-0"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8' }}
      >
        <FiSearch size={16} />
      </span>
      <input
        type="text"
        className="form-control form-input border-0"
        placeholder="Search by category name..."
        value={innerVal}
        onChange={(e) => setInnerVal(e.target.value)}
      />
    </div>
  );
};

export default CategorySearch;
