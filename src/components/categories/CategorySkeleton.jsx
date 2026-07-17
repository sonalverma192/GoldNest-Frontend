import React from 'react';
import CategoryGrid from './CategoryGrid';

const CategorySkeleton = ({ count = 6 }) => {
  const arr = Array.from({ length: count });

  return (
    <CategoryGrid>
      {arr.map((_, idx) => (
        <div key={idx} className="glass-card p-0 overflow-hidden" style={{ height: '370px' }}>
          <div className="skeleton w-100" style={{ height: '180px' }} />
          <div className="p-4">
            <div className="skeleton mb-3" style={{ height: '22px', width: '55%' }} />
            <div className="skeleton mb-2" style={{ height: '14px', width: '90%' }} />
            <div className="skeleton mb-4" style={{ height: '14px', width: '75%' }} />
            <div className="d-flex justify-content-between align-items-center">
              <div className="skeleton" style={{ height: '16px', width: '30%' }} />
              <div className="skeleton" style={{ height: '20px', width: '25%', borderRadius: '12px' }} />
            </div>
          </div>
        </div>
      ))}
    </CategoryGrid>
  );
};

export default CategorySkeleton;
