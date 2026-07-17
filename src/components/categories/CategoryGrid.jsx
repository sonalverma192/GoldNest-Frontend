import React from 'react';

const CategoryGrid = ({ children }) => {
  return (
    <div className="row g-4">
      {React.Children.map(children, (child) => (
        <div className="col-12 col-sm-6 col-lg-4">
          {child}
        </div>
      ))}
    </div>
  );
};

export default CategoryGrid;
