import React, { useState, useEffect, useContext } from 'react';
import { FiX, FiCheck, FiCamera, FiPlus } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { productService } from '../../services/productService';
import { CategoryContext } from '../../context/CategoryContext';

const EditProductModal = ({ isOpen, onClose, onRefresh, product }) => {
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
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Sync edits parameters
  useEffect(() => {
    if (product) {
      setProductName(product.name || product.productName || '');
      setProductCode(product.productCode || '');
      setCategory(product.category?._id || product.category || '');
      setDescription(product.description || '');
      setMinimumPrice(product.minPrice !== undefined ? product.minPrice : product.minimumPrice || '');
      setMaximumPrice(product.maxPrice !== undefined ? product.maxPrice : product.maximumPrice || '');
      setMinimumWeight(product.minWeight !== undefined ? product.minWeight : product.minimumWeight || '');
      setMaximumWeight(product.maxWeight !== undefined ? product.maxWeight : product.maximumWeight || '');
      setWeightUnit(product.weightUnit || 'Gram');
      setAvailableStock(product.availableStock || '');
      setIsAvailable(product.isAvailable !== undefined ? product.isAvailable : true);
      setIsFeatured(product.featured !== undefined ? product.featured : false);
      setMetaTitle(product.seoTitle || product.metaTitle || '');
      setMetaDescription(product.seoDescription || product.metaDescription || '');
      setImagePreview(product.image || product.imageUrl || '');
      setImageFile(null);
      
      // Initialize mock gallery using cover image as a starter if preferred, or empty list
      setGalleryImages(product.image ? [product.image] : []);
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

  const handleGalleryImagesChange = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter((file) => {
      if (file.size > 2 * 1024 * 1024) {
        toast.error(`${file.name} is larger than 2MB`);
        return false;
      }
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        toast.error(`${file.name} is not JPEG, PNG or WEBP`);
        return false;
      }
      return true;
    });

    const newPreviews = validFiles.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setGalleryImages((prev) => [...prev, ...newPreviews].slice(0, 5));
  };

  const removeGalleryImage = (idx) => {
    setGalleryImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !productName.trim() ||
      !productCode.trim() ||
      !category ||
      !description.trim() ||
      minimumPrice === '' ||
      maximumPrice === '' ||
      minimumWeight === '' ||
      maximumWeight === '' ||
      availableStock === ''
    ) {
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

    setLoading(true);
    const formData = new FormData();
    formData.append('name', productName.trim());
    formData.append('productCode', productCode.trim());
    formData.append('category', category);
    formData.append('description', description.trim());
    formData.append('minPrice', minimumPrice);
    formData.append('maxPrice', maximumPrice);
    formData.append('minWeight', minimumWeight);
    formData.append('maxWeight', maximumWeight);
    formData.append('weightUnit', weightUnit);
    formData.append('availableStock', availableStock);
    formData.append('isAvailable', isAvailable);
    formData.append('featured', isFeatured);
    formData.append('seoTitle', metaTitle.trim());
    formData.append('seoDescription', metaDescription.trim());
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      const res = await productService.updateProduct(product._id, formData);
      if (res.success) {
        toast.success('Product details updated successfully!');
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
            onClick={!loading ? onClose : undefined}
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
              flexDirection: 'column',
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="text-white font-weight-bold m-0" style={{ fontWeight: 700 }}>
                Edit Product Details
              </h4>
              <button onClick={onClose} disabled={loading} className="btn btn-link text-secondary p-0 border-0">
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
                          disabled={loading}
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
                          disabled={loading}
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
                          disabled={loading}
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
                          disabled={loading}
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
                        disabled={loading}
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
                          disabled={loading}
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
                          disabled={loading}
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
                          disabled={loading}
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
                          disabled={loading}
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
                          disabled={loading}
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
                          disabled={loading}
                        />
                        Is Available for Orders
                      </label>

                      <label className="d-flex align-items-center text-secondary cursor-pointer" style={{ fontSize: '0.85rem', userSelect: 'none' }}>
                        <input
                          type="checkbox"
                          checked={isFeatured}
                          onChange={(e) => setIsFeatured(e.target.checked)}
                          style={{ width: '18px', height: '18px', marginRight: '8px', accentColor: '#4f46e5' }}
                          disabled={loading}
                        />
                        Mark as Featured Product
                      </label>
                    </div>
                  </div>

                  {/* Right Column: Uploads & SEO */}
                  <div className="d-flex flex-column gap-3">
                    {/* Cover Image Upload */}
                    <div>
                      <label className="form-label text-secondary d-block" style={{ fontSize: '0.85rem' }}>
                        Product Cover Image *
                      </label>

                      {imagePreview ? (
                        <div className="position-relative rounded mb-2 overflow-hidden" style={{ height: '150px' }}>
                          <img src={imagePreview} alt="Preview" className="w-100 h-100" style={{ objectFit: 'contain', backgroundColor: 'var(--bg-primary)' }} />
                          <button
                            type="button"
                            disabled={loading}
                            onClick={() => document.getElementById('productImageEditFileInput').click()}
                            className="btn btn-primary btn-sm position-absolute bottom-2 end-2 p-2 d-flex align-items-center gap-1"
                            style={{ fontSize: '0.75rem', backgroundColor: '#4f46e5', border: 'none' }}
                          >
                            <FiCamera size={14} /> Change Cover
                          </button>
                        </div>
                      ) : (
                        <div
                          onClick={() => !loading && document.getElementById('productImageEditFileInput').click()}
                          className="drag-drop-upload-box d-flex flex-column align-items-center justify-content-center"
                          style={{ height: '150px' }}
                        >
                          <FiCamera size={24} className="text-primary mb-2" />
                          <span className="text-secondary d-block" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                            Drag & Drop to upload cover image
                          </span>
                          <small className="text-muted mt-1" style={{ fontSize: '0.72rem' }}>
                            or browse files (Max 2MB)
                          </small>
                        </div>
                      )}
                      <input
                        id="productImageEditFileInput"
                        type="file"
                        accept="image/*"
                        className="d-none"
                        onChange={handleImageChange}
                        disabled={loading}
                      />
                    </div>

                    {/* Gallery Images Upload */}
                    <div>
                      <label className="form-label text-secondary d-block" style={{ fontSize: '0.85rem' }}>
                        Product Gallery Images (Optional)
                      </label>
                      <div className="d-flex flex-wrap gap-2 mb-2">
                        {galleryImages.map((img, idx) => (
                          <div key={idx} className="position-relative rounded overflow-hidden" style={{ width: '60px', height: '60px' }}>
                            <img 
                              src={typeof img === 'object' && img !== null ? img.previewUrl : img} 
                              alt="Gallery item" 
                              className="w-100 h-100" 
                              style={{ objectFit: 'cover' }} 
                            />
                            <button
                              type="button"
                              disabled={loading}
                              onClick={() => removeGalleryImage(idx)}
                              className="btn btn-danger btn-sm position-absolute top-1 end-1 p-0 d-flex align-items-center justify-content-center"
                              style={{ width: '16px', height: '16px', borderRadius: '50%' }}
                              title="Remove Image"
                            >
                              <FiX size={10} />
                            </button>
                          </div>
                        ))}
                        {galleryImages.length < 5 && (
                          <div
                            onClick={() => !loading && document.getElementById('productGalleryFileInput').click()}
                            className="border border-secondary border-dashed rounded d-flex flex-column align-items-center justify-content-center cursor-pointer"
                            style={{ width: '60px', height: '60px', borderStyle: 'dashed', backgroundColor: 'rgba(255,255,255,0.02)' }}
                          >
                            <FiPlus size={16} className="text-secondary" />
                            <span className="text-secondary" style={{ fontSize: '0.6rem' }}>Add</span>
                          </div>
                        )}
                      </div>
                      <input
                        id="productGalleryFileInput"
                        type="file"
                        accept="image/*"
                        multiple
                        className="d-none"
                        onChange={handleGalleryImagesChange}
                        disabled={loading}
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
                        disabled={loading}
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
                        rows={2}
                        disabled={loading}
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
                  disabled={loading}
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
                      <span>Save Changes</span>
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

export default EditProductModal;
