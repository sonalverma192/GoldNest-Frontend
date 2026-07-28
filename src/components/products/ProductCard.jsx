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
  // Generate deterministic mock rating, reviews, and discount for premium Amazon look
  const charSum = product._id ? product._id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) : 100;
  const mockRating = ((charSum % 11) / 10 + 4.0).toFixed(1); 
  const mockReviews = (charSum * 3) % 400 + 45; 
  const mockDiscount = (charSum % 16) + 10; 

  const stars = [];
  const ratingNum = parseFloat(mockRating);
  for (let i = 1; i <= 5; i++) {
    if (i <= ratingNum) {
      stars.push(<FiStar key={i} size={14} fill="#fb5115" stroke="#fb5115" />);
    } else if (i - 0.5 <= ratingNum) {
      stars.push(<FiStar key={i} size={14} fill="#fb5115" stroke="#fb5115" style={{ opacity: 0.7 }} />);
    } else {
      stars.push(<FiStar key={i} size={14} fill="none" stroke="var(--text-muted)" />);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`amazon-product-card ${!product.isActive ? 'opacity-75' : ''}`}
    >
      {/* Product Image Cover (Left) */}
      <div className="amazon-product-img-container">
        <img
          src={product.imageUrl}
          alt={product.productName}
          className="amazon-product-img animate-zoom"
        />

        {/* Featured Tag Badge Overlay */}
        {product.isFeatured && (
          <div
            className="position-absolute top-2 start-2 px-2 py-0.5 rounded text-white d-flex align-items-center gap-1"
            style={{ backgroundColor: '#fb5115', fontSize: '0.65rem', fontWeight: 700, zIndex: 10 }}
          >
            <FiStar size={10} fill="#fff" />
            <span>FEATURED</span>
          </div>
        )}
      </div>

      {/* Product Details (Center) */}
      <div className="amazon-product-details">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1.5">
            <span className="badge rounded-pill bg-dark border border-secondary text-secondary" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
              {product.category?.name || 'General'}
            </span>
            <span className="text-muted" style={{ fontSize: '0.7rem', fontFamily: 'monospace' }}>
              #{product.productCode}
            </span>
          </div>

          <h5 className="text-white font-weight-bold mb-2" style={{ fontSize: '1.2rem', lineHeight: 1.3 }}>
            {product.productName}
          </h5>

          {/* Rating stars */}
          <div className="d-flex align-items-center gap-2 mb-2">
            <div className="rating-stars">
              {stars}
            </div>
            <span style={{ fontSize: '0.8rem', color: '#06b6d4', fontWeight: 600 }}>
              {mockRating} ({mockReviews} reviews)
            </span>
          </div>

          <p className="text-secondary mb-3 text-truncate-3" style={{ fontSize: '0.85rem', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '58px' }}>
            {product.description}
          </p>
        </div>

        <div className="text-secondary" style={{ fontSize: '0.8rem' }}>
          <strong>Weight:</strong> {product.minimumWeight}g - {product.maximumWeight}g ({product.weightUnit})
        </div>
      </div>

      {/* Price, Discount, Stock, Buttons (Right) */}
      <div className="amazon-product-right-panel">
        <div>
          {/* Price Range */}
          <div className="mb-2">
            <span className="text-muted d-block" style={{ fontSize: '0.75rem' }}>Price Range</span>
            <h4 className="text-white font-weight-bold m-0" style={{ color: '#06b6d4', fontSize: '1.35rem' }}>
              ${product.minimumPrice} - ${product.maximumPrice}
            </h4>
            <span className="badge bg-success mt-1.5" style={{ fontSize: '0.7rem', padding: '4px 8px' }}>
              {mockDiscount}% OFF
            </span>
          </div>

          {/* Stock Availability */}
          <div className="mb-3">
            {product.isAvailable ? (
              <span className="text-success font-weight-bold d-flex align-items-center gap-1" style={{ fontSize: '0.85rem' }}>
                <span className="rounded-circle bg-success" style={{ width: '6px', height: '6px', display: 'inline-block' }} />
                In Stock ({product.availableStock} items)
              </span>
            ) : (
              <span className="text-danger font-weight-bold d-flex align-items-center gap-1" style={{ fontSize: '0.85rem' }}>
                <span className="rounded-circle bg-danger" style={{ width: '6px', height: '6px', display: 'inline-block' }} />
                Out of Stock
              </span>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="d-flex flex-column gap-2">
          <div className="d-flex gap-2">
            <button
              onClick={() => onViewDetails(product._id)}
              className="btn btn-outline-secondary flex-grow-1 py-2 px-2 border-0 d-flex align-items-center justify-content-center gap-1.5 text-white"
              style={{ backgroundColor: 'rgba(255,255,255,0.03)', fontSize: '0.8rem', fontWeight: 600, borderRadius: '6px' }}
            >
              <FiInfo size={14} />
              <span>Details</span>
            </button>
            <button
              onClick={() => onFavToggle(product._id)}
              className="btn btn-dark p-2 border-0 d-flex align-items-center justify-content-center"
              style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '6px', width: '38px', height: '38px' }}
              title={isFav ? 'Remove from Wishlist' : 'Add to Wishlist'}
            >
              <FiHeart size={15} fill={isFav ? '#ef4444' : 'none'} className={isFav ? 'text-danger' : 'text-white'} />
            </button>
          </div>

          <button
            onClick={() => onOrderNow(product)}
            disabled={!product.isAvailable}
            className="btn btn-gradient w-100 py-2 d-flex align-items-center justify-content-center gap-1.5"
            style={{ fontSize: '0.85rem', fontWeight: 600, borderRadius: '6px' }}
          >
            <FiShoppingBag size={14} />
            <span>Order Now</span>
          </button>

          {/* Admin options */}
          {isAdmin && (
            <div className="d-flex justify-content-between gap-1.5 mt-2 border-top border-secondary-subtle pt-2">
              <button
                onClick={() => onToggleStatus(product)}
                className="btn btn-dark p-2 border-0 flex-grow-1 d-flex align-items-center justify-content-center"
                style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '6px', height: '34px' }}
                title={product.isActive ? 'Deactivate Product' : 'Activate Product'}
              >
                {product.isActive ? <FiEye size={14} className="text-white" /> : <FiEyeOff size={14} className="text-danger" />}
              </button>
              <button
                onClick={() => onToggleFeatured(product)}
                className="btn btn-dark p-2 border-0 flex-grow-1 d-flex align-items-center justify-content-center"
                style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '6px', height: '34px' }}
                title={product.isFeatured ? 'Remove Feature Tag' : 'Featured Tag'}
              >
                <FiStar size={14} className={product.isFeatured ? 'text-warning' : 'text-white'} />
              </button>
              <button
                onClick={() => onEdit(product)}
                className="btn btn-dark p-2 border-0 flex-grow-1 d-flex align-items-center justify-content-center"
                style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '6px', height: '34px' }}
                title="Edit Product"
              >
                <FiEdit size={14} className="text-white" />
              </button>
              <button
                onClick={() => onDelete(product._id)}
                className="btn btn-danger p-2 border-0 flex-grow-1 d-flex align-items-center justify-content-center"
                style={{ borderRadius: '6px', height: '34px' }}
                title="Delete Product"
              >
                <FiTrash2 size={14} className="text-white" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
