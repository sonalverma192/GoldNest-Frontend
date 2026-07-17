import React, { useState } from 'react';
import { FiX, FiEdit, FiTrash2, FiAlertTriangle } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { productService } from '../../services/productService';
import EditProductModal from './EditProductModal';

const ManageProductsModal = ({ isOpen, onClose, onRefresh, products }) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Delete confirmation local state
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleEditClick = (prod) => {
    setSelectedProduct(prod);
    setIsEditOpen(true);
  };

  const handleDeleteClick = (id) => {
    setDeleteTargetId(id);
    setIsDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;
    setDeleteLoading(true);
    try {
      const res = await productService.deleteProduct(deleteTargetId);
      if (res.success) {
        toast.success('Product deleted successfully');
        onRefresh();
        setIsDeleteConfirmOpen(false);
        setDeleteTargetId(null);
        onClose();
      }
    } catch (error) {
      toast.error(error.message || 'Failed to delete product');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center px-3"
            style={{ zIndex: 1050 }}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="position-absolute w-100 h-100 top-0 start-0"
              style={{ backgroundColor: 'var(--modal-overlay)', backdropFilter: 'blur(4px)' }}
              onClick={onClose}
            />

            {/* Dialog Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="position-relative glass-card p-4 p-sm-5 w-100"
              style={{
                maxWidth: '600px',
                backgroundColor: 'var(--modal-bg)',
                border: '1px solid var(--border-light)',
                maxHeight: '80vh',
                overflowY: 'auto'
              }}
            >
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="text-white font-weight-bold m-0" style={{ fontWeight: 700 }}>
                  Manage Products
                </h4>
                <button onClick={onClose} className="btn btn-link text-secondary p-0 border-0">
                  <FiX size={20} />
                </button>
              </div>

              {/* Products list */}
              <div className="d-flex flex-column gap-3">
                {products && products.length > 0 ? (
                  products.map((prod) => (
                    <div
                      key={prod._id}
                      className="d-flex align-items-center justify-content-between p-3 rounded"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.05)'
                      }}
                    >
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={prod.image || prod.imageUrl}
                          alt={prod.name || prod.productName}
                          className="rounded"
                          style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                        />
                        <div className="d-flex flex-column">
                          <span className="text-white font-weight-bold" style={{ fontSize: '0.95rem' }}>
                            {prod.name || prod.productName}
                          </span>
                          <span className="text-muted" style={{ fontSize: '0.75rem', fontFamily: 'monospace' }}>
                            #{prod.productCode}
                          </span>
                        </div>
                      </div>

                      <div className="manage-buttons-wrapper">
                        <button
                          onClick={() => handleEditClick(prod)}
                          className="manage-btn-edit"
                        >
                          <FiEdit size={14} />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDeleteClick(prod._id)}
                          className="manage-btn-delete"
                        >
                          <FiTrash2 size={14} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-secondary py-4">No products found.</div>
                )}
              </div>

              {/* Close footer button */}
              <div className="d-flex justify-content-end mt-4 pt-3 border-top border-secondary-subtle">
                <button
                  onClick={onClose}
                  className="btn btn-outline-secondary px-4 py-2 border-0 text-white"
                  style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Product Modal Overlay */}
      <EditProductModal
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedProduct(null);
        }}
        onRefresh={() => {
          onRefresh();
          setIsEditOpen(false);
          onClose();
        }}
        product={selectedProduct}
      />

      {/* Nested Deletion Confirmation dialog */}
      <AnimatePresence>
        {isDeleteConfirmOpen && (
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
              onClick={!deleteLoading ? () => setIsDeleteConfirmOpen(false) : undefined}
            />

            {/* Confirmation box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="position-relative glass-card p-4 p-sm-5 w-100 text-center"
              style={{ maxWidth: '400px', backgroundColor: 'var(--modal-bg)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
            >
              <div
                className="p-3 mx-auto mb-4 rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: '60px', height: '60px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}
              >
                <FiAlertTriangle size={30} />
              </div>

              <h5 className="text-white font-weight-bold mb-3">Delete Product?</h5>
              <p className="text-secondary mb-4" style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
                Are you sure you want to delete this product?
              </p>

              <div className="d-flex justify-content-center gap-3">
                <button
                  onClick={() => setIsDeleteConfirmOpen(false)}
                  disabled={deleteLoading}
                  className="btn btn-outline-secondary px-4 py-2 border-0 text-white"
                  style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                >
                  NO
                </button>
                <button
                  onClick={handleConfirmDelete}
                  disabled={deleteLoading}
                  className="btn btn-danger px-4 py-2"
                  style={{ fontWeight: 600 }}
                >
                  {deleteLoading ? (
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                  ) : (
                    'YES'
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ManageProductsModal;
