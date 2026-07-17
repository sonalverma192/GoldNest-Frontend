import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import PageHeader from '../components/common/PageHeader';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import { FiHeart, FiTrash2, FiShoppingBag, FiInfo } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Wishlist = () => {
  const { wishlist, wishlistLoading, toggleWishlist } = useContext(ProductContext);
  const navigate = useNavigate();

  if (wishlistLoading) {
    return <Loader skeleton count={3} />;
  }

  const handleOrderNow = (productId) => {
    navigate(`/products/${productId}/order`);
  };

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        title="My Wishlist"
        description="Review saved products catalog or checkout orders directly."
      />

      {wishlist.length === 0 ? (
        <EmptyState
          title="Wishlist is empty"
          description="Browse products and click the heart icon to save products here for subsequent checkouts."
          icon={<FiHeart size={48} className="text-secondary" />}
        />
      ) : (
        <div className="row g-4">
          {wishlist.map((product) => (
            <div key={product._id} className="col-12 col-sm-6 col-md-6 col-lg-3">
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card h-100 overflow-hidden d-flex flex-column justify-content-between"
              >
                {/* Product Cover image */}
                <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={product.imageUrl}
                    alt={product.productName}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover' }}
                  />

                  {/* Remove Button Overlay */}
                  <button
                    onClick={() => toggleWishlist(product._id)}
                    className="btn btn-danger p-2 position-absolute top-3 end-3 border-0"
                    style={{ borderRadius: '50%' }}
                    title="Remove from Wishlist"
                  >
                    <FiTrash2 size={14} className="text-white" />
                  </button>
                </div>

                {/* Info & Metadata */}
                <div className="p-4 flex-grow-1 d-flex flex-column justify-content-between">
                  <div>
                    <span className="text-secondary d-block mb-1" style={{ fontSize: '0.8rem' }}>
                      {product.category?.name || 'General'}
                    </span>
                    <h6 className="text-white font-weight-bold mb-2 text-truncate">
                      {product.productName}
                    </h6>
                    <p className="text-secondary mb-3 text-truncate-2" style={{ fontSize: '0.8rem', lineHeight: 1.4, height: '34px', overflow: 'hidden' }}>
                      {product.description}
                    </p>

                    {/* Price Range */}
                    <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.82rem' }}>
                      <span className="text-secondary">Price:</span>
                      <span className="text-white font-weight-bold" style={{ color: '#06b6d4' }}>
                        ${product.minimumPrice} - ${product.maximumPrice}
                      </span>
                    </div>

                    {/* Weight Range */}
                    <div className="d-flex justify-content-between mb-3" style={{ fontSize: '0.8rem' }}>
                      <span className="text-secondary">Weight ({product.weightUnit}):</span>
                      <span className="text-white">
                        {product.minimumWeight}g - {product.maximumWeight}g
                      </span>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="d-flex gap-2 pt-2 border-top border-secondary-subtle">
                    <button
                      onClick={() => navigate(`/products/${product._id}`)}
                      className="btn btn-outline-secondary flex-grow-1 py-1.5 px-3 border-0 d-flex align-items-center justify-content-center gap-1 text-white"
                      style={{ backgroundColor: 'rgba(255,255,255,0.02)', fontSize: '0.8rem' }}
                    >
                      <FiInfo size={12} />
                      <span>Details</span>
                    </button>

                    <button
                      onClick={() => handleOrderNow(product._id)}
                      disabled={!product.isAvailable}
                      className="btn btn-gradient flex-grow-1 py-1.5 px-3 d-flex align-items-center justify-content-center gap-1"
                      style={{ fontSize: '0.8rem' }}
                    >
                      <FiShoppingBag size={12} />
                      <span>Order Now</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
