import React, { useState, useEffect, useContext } from 'react';
import { FiX, FiCheck, FiPlus, FiCamera } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { productService } from '../../services/productService';
import { CategoryContext } from '../../context/CategoryContext';

const ProductModal = ({ isOpen, onClose, onRefresh, product = null }) => {
  const { categories } = useContext(CategoryContext);

  const [productName, setProductName] = useState('');
  const [productCode, setProductCode] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [minimumPrice, setMinimumPrice] = useState('');
  const [maximumPrice, setMaximumPrice] = useState('');
  const [minimumWeight, setMinimumWeight] = useState('');
  const [maximumWeight, setMaximumWeight] = useState('');
  const [weightUnit, setWeightUnit] = useState('Gram');
  const [availableStock, setAvailableStock] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);

  // Sync edits parameters
  useEffect(() => {
    if (product) {
      setProductName(product.name || '');
      setProductCode(product.productCode || '');
      setCategory(product.category?._id || product.category || '');
      setDescription(product.description || '');
      setMinimumPrice(product.minPrice || '');
      setMaximumPrice(product.maxPrice || '');
      setMinimumWeight(product.minWeight || '');
      setMaximumWeight(product.maxWeight || '');
      setWeightUnit(product.weightUnit || 'Gram');
      setAvailableStock(product.availableStock || '');
      setIsAvailable(product.isAvailable !== undefined ? product.isAvailable : true);
      setIsFeatured(product.featured !== undefined ? product.featured : false);
      setMetaTitle(product.seoTitle || '');
      setMetaDescription(product.seoDescription || '');
      setImagePreview(product.image || '');
      setImageFile(null);
    } else {
      setProductName('');
      setProductCode('');
      setCategory('');
      setDescription('');
      setMinimumPrice('');
      setMaximumPrice('');
      setMinimumWeight('');
      setMaximumWeight('');
      setWeightUnit('Gram');
      setAvailableStock('');
      setIsAvailable(true);
      setIsFeatured(false);
      setMetaTitle('');
      setMetaDescription('');
      setImagePreview('');
      setImageFile(null);
    }
  }, [product, isOpen]);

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

    if (!productName.trim() || !productCode.trim() || !category || !description.trim() || !minimumPrice || !maximumPrice || !minimumWeight || !maximumWeight || availableStock === '') {
      toast.error('Please fill in all required fields');
      return;
    }

    if (Number(minimumPrice) > Number(maximumPrice)) {
      toast.error('Minimum Price cannot exceed Maximum Price');
      return;
    }

    if (Number(minimumWeight) > Number(maximumWeight)) {
      toast.error('Minimum Weight cannot exceed Maximum Weight');
      return;
    }

    if (Number(availableStock) < 0) {
      toast.error('Stock count cannot be negative');
      return;
    }

    if (!product && !imageFile) {
      toast.error('Please upload a product cover image');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('name', productName);
    formData.append('productCode', productCode);
    formData.append('category', category);
    formData.append('description', description);
    formData.append('minPrice', minimumPrice);
    formData.append('maxPrice', maximumPrice);
    formData.append('minWeight', minimumWeight);
    formData.append('maxWeight', maximumWeight);
    formData.append('weightUnit', weightUnit);
    formData.append('availableStock', availableStock);
    formData.append('isAvailable', isAvailable);
    formData.append('featured', isFeatured);
    formData.append('seoTitle', metaTitle);
    formData.append('seoDescription', metaDescription);
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      let res;
      if (product) {
        res = await productService.updateProduct(product._id, formData);
      } else {
        res = await productService.createProduct(formData);
      }

      if (res.success) {
        toast.success(product ? 'Product details updated successfully!' : 'Product created successfully!');
        onRefresh();
        onClose();
      }
    } catch (error) {
      toast.error(error.message || 'Failed to submit product details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center px-3"
          style={{ zIndex: 1100, overflowY: 'auto' }}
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
              maxWidth: '850px',
              backgroundColor: 'var(--modal-bg)',
              border: '1px solid var(--border-light)',
              maxHeight: '90vh',
              overflowY: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="text-white font-weight-bold m-0" style={{ fontWeight: 700 }}>
                {product ? 'Edit Product details' : 'Add New Product'}
              </h4>
              <button onClick={onClose} className="btn btn-link text-secondary p-0 border-0">
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, overflow: 'hidden' }}>
              <div className="modal-form-scroll-wrapper mb-4">
                <div className="responsive-form-container">
                  {/* Left Column: Form Fields */}
                  <div className="d-flex flex-column gap-3">
                    <div className="row g-2">
                      {/* Product Name */}
                      <div className="col-12 col-sm-6">
                        <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                          Product Name *
                        </label>
                        <input
                          type="text"
                          className="form-control form-input border-0"
                          value={productName}
                          onChange={(e) => setProductName(e.target.value)}
                          placeholder="e.g. Chocolate Cake"
                          required
                        />
                      </div>

                      {/* Product Code */}
                      <div className="col-12 col-sm-6">
                        <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                          Product Code *
                        </label>
                        <input
                          type="text"
                          className="form-control form-input border-0"
                          value={productCode}
                          onChange={(e) => setProductCode(e.target.value)}
                          placeholder="e.g. PRD-CHOCO"
                          required
                        />
                      </div>
                    </div>

                    <div className="row g-2">
                      {/* Category selection */}
                      <div className="col-12 col-sm-6">
                        <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                          Category *
                        </label>
                        <select
                          className="form-select"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          required
                        >
                          <option value="">Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Available Stock */}
                      <div className="col-12 col-sm-6">
                        <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                          Available Stock *
                        </label>
                        <input
                          type="number"
                          className="form-control form-input border-0"
                          value={availableStock}
                          onChange={(e) => setAvailableStock(e.target.value)}
                          placeholder="e.g. 50"
                          min="0"
                          required
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                        Description *
                      </label>
                      <textarea
                        className="form-control form-input border-0"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe product details..."
                        rows={3}
                        required
                      />
                    </div>

                    {/* Price Ranges */}
                    <div className="row g-2">
                      <div className="col-6">
                        <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                          Min Price ($) *
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          className="form-control form-input border-0"
                          value={minimumPrice}
                          onChange={(e) => setMinimumPrice(e.target.value)}
                          placeholder="0.00"
                          required
                        />
                      </div>
                      <div className="col-6">
                        <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                          Max Price ($) *
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          className="form-control form-input border-0"
                          value={maximumPrice}
                          onChange={(e) => setMaximumPrice(e.target.value)}
                          placeholder="0.00"
                          required
                        />
                      </div>
                    </div>

                    {/* Weight Ranges */}
                    <div className="row g-2">
                      <div className="col-4">
                        <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                          Min Weight *
                        </label>
                        <input
                          type="number"
                          className="form-control form-input border-0"
                          value={minimumWeight}
                          onChange={(e) => setMinimumWeight(e.target.value)}
                          placeholder="e.g. 100"
                          required
                        />
                      </div>
                      <div className="col-4">
                        <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                          Max Weight *
                        </label>
                        <input
                          type="number"
                          className="form-control form-input border-0"
                          value={maximumWeight}
                          onChange={(e) => setMaximumWeight(e.target.value)}
                          placeholder="e.g. 500"
                          required
                        />
                      </div>
                      <div className="col-4">
                        <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                          Unit
                        </label>
                        <input
                          type="text"
                          className="form-control form-input border-0"
                          value={weightUnit}
                          onChange={(e) => setWeightUnit(e.target.value)}
                          placeholder="Gram"
                        />
                      </div>
                    </div>

                    {/* Toggles */}
                    <div className="d-flex flex-column gap-2 mt-2">
                      <label className="d-flex align-items-center text-secondary cursor-pointer" style={{ fontSize: '0.85rem', userSelect: 'none' }}>
                        <input
                          type="checkbox"
                          checked={isAvailable}
                          onChange={(e) => setIsAvailable(e.target.checked)}
                          style={{ width: '18px', height: '18px', marginRight: '8px', accentColor: '#4f46e5' }}
                        />
                        Is Available for Orders
                      </label>

                      <label className="d-flex align-items-center text-secondary cursor-pointer" style={{ fontSize: '0.85rem', userSelect: 'none' }}>
                        <input
                          type="checkbox"
                          checked={isFeatured}
                          onChange={(e) => setIsFeatured(e.target.checked)}
                          style={{ width: '18px', height: '18px', marginRight: '8px', accentColor: '#4f46e5' }}
                        />
                        Mark as Featured Product
                      </label>
                    </div>
                  </div>

                  {/* Right Column: Upload & SEO */}
                  <div className="d-flex flex-column gap-3">
                    {/* Cover Image Upload */}
                    <div>
                      <label className="form-label text-secondary d-block" style={{ fontSize: '0.85rem' }}>
                        Product Cover Image *
                      </label>

                      {imagePreview ? (
                        <div className="position-relative rounded mb-2 overflow-hidden" style={{ height: '180px' }}>
                          <img src={imagePreview} alt="Preview" className="w-100 h-100" style={{ objectFit: 'contain', backgroundColor: 'var(--bg-primary)' }} />
                          <button
                            type="button"
                            onClick={() => document.getElementById('productImageEditFileInput').click()}
                            className="btn btn-primary btn-sm position-absolute bottom-2 end-2 p-2 d-flex align-items-center gap-1"
                            style={{ fontSize: '0.75rem', backgroundColor: '#4f46e5', border: 'none' }}
                          >
                            <FiCamera size={14} /> Change Cover
                          </button>
                        </div>
                      ) : (
                        <div
                          onClick={() => document.getElementById('productImageEditFileInput').click()}
                          className="drag-drop-upload-box d-flex flex-column align-items-center justify-content-center"
                          style={{ height: '180px' }}
                        >
                          <FiCamera size={24} className="text-primary mb-2" />
                          <span className="text-secondary d-block" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                            Drag & Drop to upload cover image
                          </span>
                          <small className="text-muted mt-1" style={{ fontSize: '0.72rem' }}>
                            or browse files from your computer (Max 2MB)
                          </small>
                        </div>
                      )}
                      <input
                        id="productImageEditFileInput"
                        type="file"
                        accept="image/*"
                        className="d-none"
                        onChange={handleImageChange}
                      />
                    </div>

                    {/* SEO Meta Title */}
                    <div>
                      <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                        SEO Meta Title (Optional)
                      </label>
                      <input
                        type="text"
                        className="form-control form-input border-0"
                        value={metaTitle}
                        onChange={(e) => setMetaTitle(e.target.value)}
                        placeholder="Search Engine listing title"
                      />
                    </div>

                    {/* SEO Meta Description */}
                    <div>
                      <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                        SEO Meta Description (Optional)
                      </label>
                      <textarea
                        className="form-control form-input border-0"
                        value={metaDescription}
                        onChange={(e) => setMetaDescription(e.target.value)}
                        placeholder="Search Engine description tag snippet..."
                        rows={3}
                      />
                    </div>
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
                      <FiCheck />
                      <span>{product ? 'Save Changes' : 'Create Product'}</span>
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

export default ProductModal;
