import React from 'react';
import { FiFolder } from 'react-icons/fi';

const EmptyCategory = () => {
  return (
    <div className="text-center py-5 text-secondary glass-card mt-4">
      <FiFolder size={48} className="mb-3 text-muted" />
      <h5 className="text-white mb-2" style={{ fontWeight: 600 }}>No Categories Found</h5>
      <p className="m-0" style={{ fontSize: '0.88rem' }}>No categories matching your filters or search query exist in the catalog.</p>
    </div>
  );
};

export default EmptyCategory;
