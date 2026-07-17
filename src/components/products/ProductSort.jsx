import React from 'react';
import { FiFilter } from 'react-icons/fi';

const ProductSort = ({ value, onChange }) => {
  return (
    <div className="d-flex align-items-center gap-2">
      <span className="text-secondary d-none d-sm-inline" style={{ fontSize: '0.85rem' }}>
        <FiFilter size={14} className="me-1" /> Sort:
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
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="alpha-asc">Name: A-Z</option>
        <option value="alpha-desc">Name: Z-A</option>
        <option value="weight-asc">Weight: Low to High</option>
        <option value="weight-desc">Weight: High to Low</option>
      </select>
    </div>
  );
};

export default ProductSort;
