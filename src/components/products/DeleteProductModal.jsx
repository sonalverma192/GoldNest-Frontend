import React, { useState } from 'react';
import { FiX, FiAlertTriangle, FiTrash2 } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { productService } from '../../services/productService';

const DeleteProductModal = ({ isOpen, onClose, onRefresh, productId, product }) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!productId) return;

    setLoading(true);
    try {
      const res = await productService.deleteProduct(productId);
      if (res.success) {
        toast.success('Product deleted successfully');
        onRefresh();
        onClose();
      }
    } catch (error) {
      toast.error(error.message || 'Failed to delete product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center px-3"
          style={{ zIndex: 1100 }}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="position-absolute w-100 h-100 top-0 start-0"
            style={{ backgroundColor: 'var(--modal-overlay)', backdropFilter: 'blur(4px)' }}
            onClick={!loading ? onClose : undefined}
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="position-relative glass-card p-4 p-sm-5 w-100 text-center"
            style={{ maxWidth: '440px', backgroundColor: 'var(--modal-bg)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
          >
            <div className="d-flex justify-content-end position-absolute top-3 end-3">
              <button onClick={onClose} disabled={loading} className="btn btn-link text-secondary p-0 border-0">
                <FiX size={20} />
              </button>
            </div>

            <div
              className="p-3 mx-auto mb-4 rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: '60px', height: '60px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}
            >
              <FiAlertTriangle size={30} />
            </div>

            <h4 className="text-white font-weight-bold mb-2">Delete Product?</h4>
            <div className="mb-4">
              <p className="text-secondary mb-2" style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
                Are you sure you want to delete this product?
              </p>
              {product && (
                <div 
                  className="glass-card p-2 mx-auto text-white font-weight-bold text-center"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    maxWidth: '320px',
                    fontSize: '0.95rem',
                  }}
                >
                  {product.name || product.productName}
                </div>
              )}
            </div>

            <p className="text-secondary mb-4" style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
              All active orders history remains unchanged, but catalog items will be removed. This action cannot be undone.
            </p>

            {/* Action Buttons */}
            <div className="d-flex justify-content-center gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="btn btn-outline-secondary px-4 py-2 border-0 text-white"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="btn btn-danger d-flex align-items-center gap-1.5 px-4 py-2"
                style={{ fontWeight: 600 }}
              >
                {loading ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                ) : (
                  <>
                    <FiTrash2 />
                    <span>Delete Product</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DeleteProductModal;
