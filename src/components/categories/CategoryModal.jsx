import React, { useState, useEffect } from 'react';
import { FiX, FiPlus, FiCamera } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { categoryService } from '../../services/categoryService';

const CategoryModal = ({ isOpen, onClose, onRefresh }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);

  // Clear fields on close
  useEffect(() => {
    if (!isOpen) {
      setName('');
      setDescription('');
      setImageFile(null);
      setImagePreview('');
    }
  }, [isOpen]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Image size must be smaller than 2MB');
        return;
      }
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        toast.error('Allowed formats are JPEG, PNG and WEBP');
        return;
      }
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Category Name is required');
      return;
    }
    if (!description.trim()) {
      toast.error('Description is required');
      return;
    }
    if (!imageFile) {
      toast.error('Category Image is required');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('name', name.trim());
    formData.append('description', description.trim());
    formData.append('image', imageFile); // Matches multer field name in route

    try {
      const res = await categoryService.createCategory(formData);
      if (res.success) {
        toast.success('Category Created Successfully');
        onRefresh();
        onClose();
      }
    } catch (error) {
      toast.error(error.message || 'Failed to create category');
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
            onClick={onClose}
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="position-relative glass-card p-4 p-sm-5 w-100 my-4"
            style={{ 
              maxWidth: '750px', 
              backgroundColor: 'var(--modal-bg)', 
              border: '1px solid var(--border-light)',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="text-white font-weight-bold m-0" style={{ fontWeight: 700 }}>
                Add New Category
              </h4>
              <button onClick={onClose} className="btn btn-link text-secondary p-0 border-0">
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="responsive-form-container mb-4">
                {/* Left Column: Form Fields */}
                <div className="d-flex flex-column gap-3">
                  {/* Category Name */}
                  <div>
                    <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                      Category Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-input border-0"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Bakery Products"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                      Description
                    </label>
                    <textarea
                      className="form-control form-input border-0"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Provide description..."
                      rows={4}
                      required
                    />
                  </div>
                </div>

                {/* Right Column: Upload */}
                <div className="d-flex flex-column gap-3">
                  {/* Category Image upload trigger */}
                  <div>
                    <label className="form-label text-secondary d-block" style={{ fontSize: '0.85rem' }}>
                      Category Cover Image
                    </label>

                    {imagePreview ? (
                      <div className="position-relative rounded mb-2 overflow-hidden" style={{ height: '170px' }}>
                        <img src={imagePreview} alt="Preview" className="w-100 h-100" style={{ objectFit: 'cover' }} />
                        <button
                          type="button"
                          onClick={() => {
                            setImageFile(null);
                            setImagePreview('');
                          }}
                          className="btn btn-danger btn-sm position-absolute top-2 end-2 p-1.5"
                          style={{ borderRadius: '50%' }}
                        >
                          <FiX size={14} />
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => document.getElementById('categoryImageAddInput').click()}
                        className="border border-secondary border-dashed rounded p-4 text-center cursor-pointer d-flex flex-column align-items-center justify-content-center"
                        style={{ borderStyle: 'dashed', backgroundColor: 'rgba(255,255,255,0.02)', height: '170px' }}
                      >
                        <FiCamera size={24} className="text-secondary mb-2" />
                        <span className="text-secondary d-block" style={{ fontSize: '0.8rem' }}>
                          Click to upload cover image (Max 2MB)
                        </span>
                      </div>
                    )}
                    <input
                      id="categoryImageAddInput"
                      type="file"
                      accept="image/*"
                      className="d-none"
                      onChange={handleImageChange}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-flex justify-content-end gap-2 pt-3 border-top border-secondary-subtle">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn btn-outline-secondary px-4 py-2 border-0 text-white"
                  style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-gradient d-flex align-items-center gap-1.5 px-4"
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                  ) : (
                    <>
                      <FiPlus />
                      <span>Create</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CategoryModal;
