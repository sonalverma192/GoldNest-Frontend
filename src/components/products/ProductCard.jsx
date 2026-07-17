import React from 'react';
import { FiHeart, FiEdit, FiTrash2, FiEye, FiEyeOff, FiShoppingBag, FiInfo, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';

const ProductCard = ({
  product,
  isAdmin = false,
  isFav = false,
  onFavToggle,
  onEdit,
  onDelete,
  onToggleStatus,
  onToggleFeatured,
  onViewDetails,
  onOrderNow,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={`glass-card h-100 overflow-hidden d-flex flex-column position-relative ${
        !product.isActive ? 'opacity-75' : ''
      }`}
    >
      {/* Product Image Cover */}
      <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
        <img
          src={product.imageUrl}
          alt={product.productName}
          className="w-100 h-100"
          style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />

        {/* Featured Tag Badge Overlay */}
        {product.isFeatured && (
          <div
            className="position-absolute top-3 start-3 px-2 py-1 rounded text-white d-flex align-items-center gap-1"
            style={{ backgroundColor: 'rgba(234, 179, 8, 0.95)', fontSize: '0.75rem', fontWeight: 700 }}
          >
            <FiStar size={12} fill="#fff" />
            <span>FEATURED</span>
          </div>
        )}

        {/* Availability Badge */}
        <div
          className="position-absolute bottom-3 start-3 px-2.5 py-1 rounded text-white font-weight-bold"
          style={{
            backgroundColor: product.isAvailable ? 'rgba(34, 197, 94, 0.9)' : 'rgba(239, 68, 68, 0.9)',
            fontSize: '0.7rem',
            letterSpacing: '0.05em',
          }}
        >
          {product.isAvailable ? 'IN STOCK' : 'OUT OF STOCK'}
        </div>

        {/* Action button overlay triggers */}
        <div className="position-absolute top-3 end-3 d-flex flex-column gap-2" onClick={(e) => e.stopPropagation()}>
          {/* Wishlist Button for everyone including admin if logged */}
          <button
            onClick={() => onFavToggle(product._id)}
            className="btn btn-dark p-2 border-0"
            style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '50%' }}
            title={isFav ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <FiHeart size={15} fill={isFav ? '#ef4444' : 'none'} className={isFav ? 'text-danger' : 'text-white'} />
          </button>

          {/* Admin management keys */}
          {isAdmin && (
            <>
              <button
                onClick={() => onToggleStatus(product)}
                className="btn btn-dark p-2 border-0"
                style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '50%' }}
                title={product.isActive ? 'Deactivate Product' : 'Activate Product'}
              >
                {product.isActive ? <FiEye size={15} className="text-white" /> : <FiEyeOff size={15} className="text-danger" />}
              </button>
              <button
                onClick={() => onToggleFeatured(product)}
                className="btn btn-dark p-2 border-0"
                style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '50%' }}
                title={product.isFeatured ? 'Remove Feature Tag' : 'Featured Tag'}
              >
                <FiStar size={15} className={product.isFeatured ? 'text-warning' : 'text-white'} />
              </button>
              <button
                onClick={() => onEdit(product)}
                className="btn btn-dark p-2 border-0"
                style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '50%' }}
                title="Edit Product"
              >
                <FiEdit size={15} className="text-white" />
              </button>
              <button
                onClick={() => onDelete(product._id)}
                className="btn btn-danger p-2 border-0"
                style={{ borderRadius: '50%' }}
                title="Delete Product"
              >
                <FiTrash2 size={15} className="text-white" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Description text area */}
      <div className="p-4 flex-grow-1 d-flex flex-column justify-content-between">
        <div>
          <div className="d-flex justify-content-between align-items-start mb-2">
            <span className="text-secondary" style={{ fontSize: '0.8rem' }}>
              {product.category?.name || 'General'}
            </span>
            <span className="text-muted" style={{ fontSize: '0.75rem', fontFamily: 'monospace' }}>
              #{product.productCode}
            </span>
          </div>

          <h5 className="text-white font-weight-bold mb-2 text-truncate">{product.productName}</h5>
          
          <p className="text-secondary mb-3 text-truncate-2" style={{ fontSize: '0.82rem', lineHeight: 1.4, height: '38px', overflow: 'hidden' }}>
            {product.description}
          </p>

          {/* Price Range */}
          <div className="d-flex justify-content-between mb-1.5" style={{ fontSize: '0.85rem' }}>
            <span className="text-secondary">Price Range:</span>
            <span className="text-white font-weight-bold" style={{ color: '#06b6d4' }}>
              ${product.minimumPrice} - ${product.maximumPrice}
            </span>
          </div>

          {/* Weight Range */}
          <div className="d-flex justify-content-between mb-3" style={{ fontSize: '0.82rem' }}>
            <span className="text-secondary">Weight Unit ({product.weightUnit}):</span>
            <span className="text-white">
              {product.minimumWeight}g - {product.maximumWeight}g
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="d-flex gap-2 mt-2 pt-2 border-top border-secondary-subtle">
          <button
            onClick={() => onViewDetails(product._id)}
            className="btn btn-outline-secondary flex-grow-1 py-2 px-3 border-0 d-flex align-items-center justify-content-center gap-1.5 text-white"
            style={{ backgroundColor: 'rgba(255,255,255,0.03)', fontSize: '0.85rem' }}
          >
            <FiInfo size={14} />
            <span>Details</span>
          </button>
          
          <button
            onClick={() => onOrderNow(product)}
            disabled={!product.isAvailable}
            className="btn btn-gradient flex-grow-1 py-2 px-3 d-flex align-items-center justify-content-center gap-1.5"
            style={{ fontSize: '0.85rem' }}
          >
            <FiShoppingBag size={14} />
            <span>Order Now</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
