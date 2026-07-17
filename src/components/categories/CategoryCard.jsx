import React from 'react';
import { FiEdit, FiTrash2, FiEye, FiEyeOff } from 'react-icons/fi';

const CategoryCard = ({ 
  category, 
  isAdmin = false, 
  onEdit, 
  onDelete, 
  onToggleStatus, 
  onClick 
}) => {
  const count = category.productCount !== undefined && category.productCount !== null ? category.productCount : 0;
  const countText = `${count} ${count === 1 ? 'Product' : 'Products'}`;

  return (
    <div
      className={`category-card-premium ${!category.isActive ? 'opacity-75' : ''}`}
      onClick={onClick}
    >
      {/* Category Image Cover */}
      <div className="category-card-image-wrapper">
        <img
          src={category.image}
          alt={category.name}
          className="category-card-image"
        />
        
        {/* Inactive Category status tag overlay */}
        {!category.isActive && (
          <div 
            className="position-absolute top-3 start-3 px-2.5 py-1 rounded text-white font-weight-bold"
            style={{ backgroundColor: 'rgba(239, 68, 68, 0.95)', fontSize: '0.75rem', letterSpacing: '0.05em', zIndex: 2 }}
          >
            INACTIVE
          </div>
        )}

        {/* Admin management buttons overlay */}
        {isAdmin && (
          <div 
            className="position-absolute top-3 end-3 d-flex gap-2"
            style={{ zIndex: 10 }}
            onClick={(e) => e.stopPropagation()} // Stop triggering parent navigation clicks
          >
            <button
              onClick={() => onToggleStatus(category)}
              className="btn btn-sm btn-dark p-2 border-0"
              style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '6px' }}
              title={category.isActive ? 'Deactivate Category' : 'Activate Category'}
            >
              {category.isActive ? <FiEye size={14} className="text-white" /> : <FiEyeOff size={14} className="text-danger" />}
            </button>
            <button
              onClick={() => onEdit(category)}
              className="btn btn-sm btn-dark p-2 border-0"
              style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '6px' }}
              title="Edit Category"
            >
              <FiEdit size={14} className="text-white" />
            </button>
            <button
              onClick={() => onDelete(category._id)}
              className="btn btn-sm btn-danger p-2 border-0"
              style={{ borderRadius: '6px' }}
              title="Delete Category"
            >
              <FiTrash2 size={14} className="text-white" />
            </button>
          </div>
        )}
      </div>

      {/* Description info contents */}
      <div className="category-card-body">
        <div className="category-card-info">
          <h5 className="category-card-title">{category.name}</h5>
          <p className="category-card-description">
            {category.description}
          </p>
        </div>
        
        {/* Dynamic active products count */}
        <div className="category-card-footer">
          <span className="category-card-explore">
            Explore Items &rarr;
          </span>
          <span className="category-badge">
            {countText}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
