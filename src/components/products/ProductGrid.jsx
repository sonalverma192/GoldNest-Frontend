import React from 'react';

const ProductGrid = ({ children }) => {
  return (
    <div className="d-flex flex-column gap-4 w-100">
      {children}
    </div>
  );
};

export default ProductGrid;
