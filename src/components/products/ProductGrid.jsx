import React from 'react';

const ProductGrid = ({ children }) => {
  return (
    <div className="row g-4">
      {React.Children.map(children, (child) => (
        <div className="col-12 col-sm-6 col-md-6 col-lg-3">
          {child}
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
