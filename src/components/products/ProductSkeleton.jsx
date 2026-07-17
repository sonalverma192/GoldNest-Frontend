import React from 'react';
import ProductGrid from './ProductGrid';

const ProductSkeleton = ({ count = 8 }) => {
  const arr = Array.from({ length: count });

  return (
    <ProductGrid>
      {arr.map((_, idx) => (
        <div key={idx} className="glass-card p-0 overflow-hidden" style={{ height: '450px' }}>
          <div className="skeleton w-100" style={{ height: '220px' }} />
          <div className="p-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <div className="skeleton" style={{ height: '14px', width: '25%' }} />
              <div className="skeleton" style={{ height: '14px', width: '20%' }} />
            </div>
            <div className="skeleton mb-3" style={{ height: '22px', width: '70%' }} />
            <div className="skeleton mb-2" style={{ height: '14px', width: '100%' }} />
            <div className="skeleton mb-4" style={{ height: '14px', width: '85%' }} />
            
            <div className="skeleton mb-2" style={{ height: '16px', width: '50%' }} />
            <div className="skeleton mb-4" style={{ height: '16px', width: '60%' }} />
            
            <div className="d-flex gap-2">
              <div className="skeleton flex-grow-1" style={{ height: '36px', borderRadius: '4px' }} />
              <div className="skeleton flex-grow-1" style={{ height: '36px', borderRadius: '4px' }} />
            </div>
          </div>
        </div>
      ))}
    </ProductGrid>
  );
};

export default ProductSkeleton;
