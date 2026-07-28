import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import { ProductContext } from '../../context/ProductContext';
import { FiArrowLeft, FiHeart, FiShoppingBag, FiStar, FiCalendar, FiClock, FiLayers, FiAlertCircle } from 'react-icons/fi';
import Loader from '../common/Loader';
import ImageViewer from './ImageViewer';
import NewProductGrid from './NewProductGrid';
import { motion } from 'framer-motion';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, wishlist, toggleWishlist } = useContext(ProductContext) || { products: [], wishlist: [], toggleWishlist: () => {} };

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
    navigate(`/products/${product._id}/order`);
  };

  // Get related products by matching category
  const relatedProducts = (products || [])
    .filter((p) => p._id !== product._id && p.category?._id === product.category?._id && p.isAvailable)
    .slice(0, 4);

  // Fallback if no matching categories
  const fallbackProducts = (products || [])
    .filter((p) => p._id !== product._id && p.isAvailable)
    .slice(0, 4);

  const productsToShow = relatedProducts.length > 0 ? relatedProducts : fallbackProducts;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Back button */}
      <div className="mb-4">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 text-secondary"
          style={{ fontSize: '0.9rem' }}
        >
          <FiArrowLeft /> Back to Catalog
        </button>
      </div>

      <div className="row g-5 mb-5">
        {/* Left Side: Product Gallery */}
        <div className="col-12 col-md-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="position-relative overflow-hidden rounded-4 border border-light cursor-pointer"
            style={{ height: '480px', backgroundColor: 'var(--bg-secondary)', boxShadow: 'var(--shadow-premium)' }}
            onClick={() => setIsZoomOpen(true)}
          >
            <img
              src={product.image || product.imageUrl}
              alt={product.name || product.productName}
              className="w-100 h-100"
              style={{ objectFit: 'contain', padding: '2rem' }}
            />
            {(product.featured !== undefined ? product.featured : product.isFeatured) && (
              <div
                className="position-absolute top-3 start-3 px-3 py-1.5 rounded-pill text-white d-flex align-items-center gap-1"
                style={{ backgroundColor: 'rgba(245, 158, 11, 0.95)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.05em' }}
              >
                <FiStar size={12} fill="#fff" />
                <span>FEATURED COLLECTION</span>
              </div>
            )}
            <div
              className="position-absolute bottom-3 end-3 px-3 py-1.5 rounded-pill text-white"
              style={{ backgroundColor: 'rgba(15, 23, 42, 0.75)', fontSize: '0.72rem', fontWeight: 600 }}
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
              {/* Category label */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="badge rounded-pill py-2 px-3 text-secondary d-flex align-items-center gap-1.5" style={{ fontSize: '0.75rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                  <FiLayers size={12} />
                  <span>{product.category?.name || 'Jewelry'}</span>
                </span>
                <span className="text-secondary" style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}>
                  Code: #{product.productCode || 'N/A'}
                </span>
              </div>

              {/* Title */}
              <h1 className="h2 font-weight-bold mb-3" style={{ fontWeight: 800, fontSize: '2.25rem', color: 'var(--text-primary)' }}>
                {product.name || product.productName}
              </h1>

              {/* Star rating mock */}
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="d-flex text-warning">
                  <FiStar fill="#f59e0b" size={14} />
                  <FiStar fill="#f59e0b" size={14} />
                  <FiStar fill="#f59e0b" size={14} />
                  <FiStar fill="#f59e0b" size={14} />
                  <FiStar fill="none" size={14} color="#f59e0b" />
                </div>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>4.2 (28 Reviews)</span>
              </div>

              {/* Price estimation */}
              <div className="mb-4">
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Estimated Pricing</span>
                <span style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--primary)' }}>
                  ${product.minPrice !== undefined ? product.minPrice : product.minimumPrice} - ${product.maxPrice !== undefined ? product.maxPrice : product.maximumPrice}
                </span>
              </div>

              {/* Description */}
              <div className="mb-4">
                <h6 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}>Description</h6>
                <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {product.description || 'No description provided for this catalog piece.'}
                </p>
              </div>

              {/* Specs Grid */}
              <div className="row g-3 mb-4">
                {/* Weight Spec */}
                <div className="col-6">
                  <div className="p-3 rounded-3" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                    <span className="text-secondary d-block mb-1" style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Weight Selection ({product.weightUnit || 'g'})</span>
                    <span className="font-weight-bold" style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 700 }}>
                      {product.minWeight !== undefined ? product.minWeight : product.minimumWeight}g - {product.maxWeight !== undefined ? product.maxWeight : product.maximumWeight}g
                    </span>
                  </div>
                </div>

                {/* Stock status */}
                <div className="col-6">
                  <div className="p-3 rounded-3" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                    <span className="text-secondary d-block mb-1" style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Stock Availability</span>
                    <span className="font-weight-bold d-flex align-items-center gap-1.5" style={{ fontSize: '1rem', color: product.isAvailable ? '#10b981' : '#ef4444', fontWeight: 700 }}>
                      <FiAlertCircle size={14} />
                      <span>{product.isAvailable ? 'In Stock' : 'Out of Stock'}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Metadata audits */}
              <div className="d-flex flex-column gap-2 mb-4 pt-3 border-top border-light" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <div className="d-flex align-items-center gap-2">
                  <FiCalendar />
                  <span>Added to catalog: {new Date(product.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FiClock />
                  <span>Last modified: {new Date(product.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Actions Panel */}
            <div className="d-flex gap-3 pt-3 border-top border-light">
              <button
                onClick={() => toggleWishlist(product._id)}
                className="btn btn-outline-secondary py-2.5 px-4 border-light d-flex align-items-center gap-2"
                style={{ borderRadius: '12px' }}
              >
                <FiHeart fill={isFav ? '#ef4444' : 'none'} className={isFav ? 'text-danger' : 'text-secondary'} />
                <span className="text-secondary">{isFav ? 'Saved' : 'Save'}</span>
              </button>

              <button
                onClick={handleOrderRedirect}
                disabled={!product.isAvailable}
                className="btn btn-gradient flex-grow-1 py-2.5 px-4 d-flex align-items-center justify-content-center gap-2"
                style={{ borderRadius: '12px' }}
              >
                <FiShoppingBag />
                <span>Configure Order Request</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Products Grid */}
      {productsToShow.length > 0 && (
        <div className="mt-5 pt-5 border-top border-light">
          <div className="mb-4">
            <h3 style={{ fontWeight: 800, fontSize: '1.5rem', color: 'var(--text-primary)' }}>Related Gold Jewelries</h3>
            <p className="text-secondary" style={{ fontSize: '0.88rem' }}>Check out other exquisite items in our catalog collection.</p>
          </div>
          <NewProductGrid
            products={productsToShow}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            onOrderNow={(p) => navigate(`/products/${p._id}/order`)}
            onViewDetails={(id) => navigate(`/products/${id}`)}
            isAdmin={false}
          />
        </div>
      )}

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
