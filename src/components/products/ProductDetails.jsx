import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import { ProductContext } from '../../context/ProductContext';
import { FiArrowLeft, FiHeart, FiShoppingBag, FiStar, FiCalendar, FiClock, FiLayers } from 'react-icons/fi';
import Loader from '../common/Loader';
import ImageViewer from './ImageViewer';
import { motion } from 'framer-motion';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { wishlist, toggleWishlist } = useContext(ProductContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/products/${id}`);
        if (res.success) {
          setProduct(res.data);
        }
      } catch (error) {
        console.error('Failed to load product details:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  if (loading) {
    return <Loader fullPage />;
  }

  if (!product) {
    return (
      <div className="text-center py-5 text-secondary">
        <h5>Product details could not be found.</h5>
        <button onClick={() => navigate('/products')} className="btn btn-outline-secondary mt-3 text-white border-0">
          Back to Products List
        </button>
      </div>
    );
  }

  const isFav = wishlist.some((item) => item._id === product._id);

  const handleOrderRedirect = () => {
    // Navigate to order page mapping product target details
    navigate(`/products/${product._id}/order`);
  };

  return (
    <div>
      {/* Back button link */}
      <div className="mb-4">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 text-secondary"
          style={{ fontSize: '0.9rem' }}
        >
          <FiArrowLeft /> Back to Catalog
        </button>
      </div>

      <div className="row g-5">
        {/* Left Side: Product Image ( occupies half of layout width) */}
        <div className="col-12 col-md-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="position-relative overflow-hidden rounded-3 border border-secondary-subtle cursor-pointer"
            style={{ height: '450px', backgroundColor: 'var(--bg-secondary)' }}
            onClick={() => setIsZoomOpen(true)}
          >
            <img
              src={product.image || product.imageUrl}
              alt={product.name || product.productName}
              className="w-100 h-100"
              style={{ objectFit: 'contain' }}
            />
            {(product.featured !== undefined ? product.featured : product.isFeatured) && (
              <div
                className="position-absolute top-3 start-3 px-3 py-1.5 rounded text-white d-flex align-items-center gap-1.5"
                style={{ backgroundColor: 'rgba(234, 179, 8, 0.95)', fontSize: '0.8rem', fontWeight: 700 }}
              >
                <FiStar size={14} fill="#fff" />
                <span>FEATURED PRODUCT</span>
              </div>
            )}
            <div
              className="position-absolute bottom-3 end-3 px-3 py-1.5 rounded text-white"
              style={{ backgroundColor: 'rgba(0,0,0,0.6)', fontSize: '0.75rem', fontWeight: 600 }}
            >
              Click Cover Image to Zoom
            </div>
          </motion.div>
        </div>

        {/* Right Side: Product Details & Specs */}
        <div className="col-12 col-md-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="d-flex flex-column h-100 justify-content-between"
          >
            <div>
              {/* Category + Code Header info */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="badge rounded-pill py-2 px-3 bg-dark border border-secondary text-secondary d-flex align-items-center gap-1.5" style={{ fontSize: '0.8rem' }}>
                  <FiLayers size={14} />
                  <span>{product.category?.name || 'General'}</span>
                </span>
                <span className="text-secondary" style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}>
                  Code: #{product.productCode}
                </span>
              </div>

              {/* Product Title */}
              <h2 className="text-white font-weight-bold mb-3" style={{ fontWeight: 800 }}>
                {product.name || product.productName}
              </h2>

              {/* Availability Badge */}
              <div className="mb-4">
                <span
                  className="badge px-3 py-2 text-white"
                  style={{
                    backgroundColor: product.isAvailable ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                    color: product.isAvailable ? '#22c55e' : '#ef4444',
                    border: `1px solid ${product.isAvailable ? '#22c55e' : '#ef4444'}`,
                    fontSize: '0.8rem',
                  }}
                >
                  {product.isAvailable ? 'AVAILABLE IN STOCK' : 'OUT OF STOCK / UNAVAILABLE'}
                </span>
              </div>

              {/* Description */}
              <h6 className="text-white font-weight-bold mb-2">Description</h6>
              <p className="text-secondary mb-4" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                {product.description}
              </p>

              {/* Specs Grid */}
              <div className="row g-3 mb-4">
                {/* Pricing Spec */}
                <div className="col-6">
                  <div className="glass-card p-3">
                    <span className="text-secondary d-block mb-1" style={{ fontSize: '0.75rem' }}>PRICING ESTIMATION</span>
                    <span className="text-white font-weight-bold" style={{ fontSize: '1.05rem', color: '#06b6d4' }}>
                      ${product.minPrice !== undefined ? product.minPrice : product.minimumPrice} - ${product.maxPrice !== undefined ? product.maxPrice : product.maximumPrice}
                    </span>
                  </div>
                </div>

                {/* Weight Spec */}
                <div className="col-6">
                  <div className="glass-card p-3">
                    <span className="text-secondary d-block mb-1" style={{ fontSize: '0.75rem' }}>WEIGHTS ({product.weightUnit})</span>
                    <span className="text-white font-weight-bold" style={{ fontSize: '1.05rem' }}>
                      {product.minWeight !== undefined ? product.minWeight : product.minimumWeight}g - {product.maxWeight !== undefined ? product.maxWeight : product.maximumWeight}g
                    </span>
                  </div>
                </div>
              </div>

              {/* Metadata Audits */}
              <div className="d-flex flex-column gap-2 mb-4 pt-3 border-top border-secondary-subtle" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <div className="d-flex align-items-center gap-2">
                  <FiCalendar />
                  <span>Added to catalog: {new Date(product.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FiClock />
                  <span>Last modified settings: {new Date(product.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Actions Panel */}
            <div className="d-flex gap-3 pt-3 border-top border-secondary-subtle">
              <button
                onClick={() => toggleWishlist(product._id)}
                className="btn btn-outline-secondary py-2.5 px-4 border-0 d-flex align-items-center gap-2 text-white"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <FiHeart fill={isFav ? '#ef4444' : 'none'} className={isFav ? 'text-danger' : 'text-white'} />
                <span>{isFav ? 'Remove Favorite' : 'Save to Wishlist'}</span>
              </button>

              <button
                onClick={handleOrderRedirect}
                disabled={!product.isAvailable}
                className="btn btn-gradient flex-grow-1 py-2.5 px-4 d-flex align-items-center justify-content-center gap-2"
              >
                <FiShoppingBag />
                <span>Order Now</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Large Image Preview Modal overlay */}
      <ImageViewer
        isOpen={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        imageUrl={product.image || product.imageUrl}
        productName={product.name || product.productName}
      />
    </div>
  );
};

export default ProductDetails;
