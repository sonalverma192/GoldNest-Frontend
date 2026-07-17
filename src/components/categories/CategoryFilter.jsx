import React from 'react';
import { FiFilter } from 'react-icons/fi';

const CategoryFilter = ({ value, onChange }) => {
  return (
    <div className="d-flex align-items-center gap-2">
      <span className="text-secondary d-none d-sm-inline" style={{ fontSize: '0.85rem' }}>
        <FiFilter size={14} className="me-1" /> Sort By:
      </span>
      <select
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          borderRadius: '8px',
          padding: '0.5rem 2rem 0.5rem 1rem',
          cursor: 'pointer',
        }}
      >
        <option value="">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="alpha-asc">A-Z (Alphabetical)</option>
        <option value="alpha-desc">Z-A (Reverse)</option>
      </select>
    </div>
  );
};

export default CategoryFilter;
