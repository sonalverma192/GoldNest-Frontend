import React, { useState, useEffect, useContext } from 'react';
import { FiX, FiCheckCircle, FiPhone, FiMapPin, FiClipboard, FiShoppingBag } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { api } from '../../services/api';
import { OrderContext } from '../../context/OrderContext';

const OrderFormModal = ({ isOpen, onClose, productId, onRefresh }) => {
  const { placeOrder } = useContext(OrderContext);

  const [product, setProduct] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(false);

  // Form states
  const [selectedWeight, setSelectedWeight] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);

  // Load product info
  useEffect(() => {
    const fetchProduct = async () => {
      if (!productId || !isOpen) return;
      setLoadingProduct(true);
      try {
        const res = await api.get(`/products/${productId}`);
        if (res.success) {
          setProduct(res.data);
          setSelectedWeight(res.data.minimumWeight || '');
        }
      } catch (error) {
        toast.error('Failed to load product details for order');
      } finally {
        setLoadingProduct(false);
      }
    };

    fetchProduct();
  }, [productId, isOpen]);

  // Reset form on close
  useEffect(() => {
    if (!isOpen) {
      setProduct(null);
      setSelectedWeight('');
      setQuantity(1);
      setCustomerNotes('');
    }
  }, [isOpen]);

  // Live total estimation calculator
  const calculateEstimatedTotal = () => {
    if (!product || !quantity || !selectedWeight) return 0;
    const qty = Number(quantity);
    const weight = Number(selectedWeight);

    if (qty <= 0 || weight <= 0) return 0;

    const weightRange = product.maximumWeight - product.minimumWeight || 1;
    const weightPct = (weight - product.minimumWeight) / weightRange;
    const boundedPct = Math.max(0, Math.min(1, weightPct));
    
    // Linearly interpolate unit price between minimumPrice and maximumPrice
    const unitPrice = product.minimumPrice + (product.maximumPrice - product.minimumPrice) * boundedPct;
    return Math.round(unitPrice * qty * 100) / 100;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedWeight || !quantity || !customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      toast.error('Please enter all required delivery details');
      return;
    }

    if (Number(quantity) <= 0) {
      toast.error('Quantity must be positive');
      return;
    }

    if (Number(quantity) > product.availableStock) {
      toast.error(`Quantity cannot exceed available stock of ${product.availableStock}`);
      return;
    }

    if (Number(selectedWeight) <= 0) {
      toast.error('Weight must be positive');
      return;
    }

    setSubmitLoading(true);
    const res = await placeOrder({
      productId,
      selectedWeight: Number(selectedWeight),
      quantity: Number(quantity),
      customerName,
      customerPhone,
      customerAddress,
      customerNotes,
    });
    setSubmitLoading(false);

    if (res.success) {
      onRefresh();
      onClose();
    }
  };

  const estimatedTotal = calculateEstimatedTotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center px-3"
          style={{ zIndex: 1150 }}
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
            style={{ maxWidth: '560px', backgroundColor: 'var(--modal-bg)', border: '1px solid var(--border-light)' }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="text-white font-weight-bold m-0" style={{ fontWeight: 700 }}>
                Configure Your Order
              </h4>
              <button onClick={onClose} className="btn btn-link text-secondary p-0 border-0">
                <FiX size={20} />
              </button>
            </div>

            {loadingProduct ? (
              <div className="text-center py-4">
                <span className="spinner-border spinner-border-sm text-primary" role="status" aria-hidden="true" />
              </div>
            ) : !product ? (
              <p className="text-danger">Failed to fetch product information details.</p>
            ) : (
              <form onSubmit={handleSubmit}>
                {/* Product Summary Header */}
                <div
                  className="d-flex align-items-center gap-3 p-3 rounded mb-4"
                  style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)' }}
                >
                  <img
                    src={product.imageUrl}
                    alt={product.productName}
                    style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                  />
                  <div>
                    <h6 className="text-white font-weight-bold m-0">{product.productName}</h6>
                    <small className="text-secondary">
                      Available Stock: {product.availableStock} items
                    </small>
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  {/* Select Weight */}
                  <div className="col-6">
                    <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                      Weight ({product.weightUnit || 'Gram'}) *
                    </label>
                    <input
                      type="number"
                      className="form-control form-input border-0"
                      value={selectedWeight}
                      onChange={(e) => setSelectedWeight(e.target.value)}
                      placeholder={`${product.minimumWeight} - ${product.maximumWeight}`}
                      min={product.minimumWeight}
                      max={product.maximumWeight}
                      required
                    />
                    <small className="text-muted" style={{ fontSize: '0.72rem' }}>
                      Range: {product.minimumWeight}g - {product.maximumWeight}g
                    </small>
                  </div>

                  {/* Quantity */}
                  <div className="col-6">
                    <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                      Quantity *
                    </label>
                    <input
                      type="number"
                      className="form-control form-input border-0"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                      min="1"
                      max={product.availableStock}
                      required
                    />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  {/* Customer Name */}
                  <div className="col-6">
                    <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                      Recipient Name *
                    </label>
                    <input
                      type="text"
                      className="form-control form-input border-0"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  {/* Customer Phone */}
                  <div className="col-6">
                    <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                      Contact Number *
                    </label>
                    <div className="input-group">
                      <span className="input-group-text border-0" style={{ backgroundColor: 'rgba(255,255,255,0.04)', color: '#94a3b8' }}>
                        <FiPhone size={14} />
                      </span>
                      <input
                        type="text"
                        className="form-control form-input border-0"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+1 555-0199"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Customer Address */}
                <div className="mb-3">
                  <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                    Delivery Address *
                  </label>
                  <div className="input-group">
                    <span className="input-group-text border-0" style={{ backgroundColor: 'rgba(255,255,255,0.04)', color: '#94a3b8' }}>
                      <FiMapPin size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-input border-0"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Street details, Apt, ZIP code"
                      required
                    />
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="mb-4">
                  <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                    Delivery Notes (Optional)
                  </label>
                  <div className="input-group">
                    <span className="input-group-text border-0" style={{ backgroundColor: 'rgba(255,255,255,0.04)', color: '#94a3b8' }}>
                      <FiClipboard size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-input border-0"
                      value={customerNotes}
                      onChange={(e) => setCustomerNotes(e.target.value)}
                      placeholder="e.g. Leave by reception desks"
                    />
                  </div>
                </div>

                {/* Live Estimated Price Display Banner */}
                <div
                  className="d-flex justify-content-between align-items-center p-3 rounded mb-4 text-white"
                  style={{
                    backgroundColor: 'rgba(6, 182, 212, 0.08)',
                    border: '1px solid rgba(6, 182, 212, 0.25)',
                  }}
                >
                  <span style={{ fontSize: '0.85rem', color: '#06b6d4', fontWeight: 600 }}>
                    Estimated Total Checkout:
                  </span>
                  <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                    ${estimatedTotal}
                  </span>
                </div>

                {/* Actions */}
                <div className="d-flex justify-content-end gap-2">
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
                    disabled={submitLoading}
                    className="btn btn-gradient d-flex align-items-center gap-1.5 px-4"
                  >
                    {submitLoading ? (
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                    ) : (
                      <>
                        <FiShoppingBag />
                        <span>Place Order</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default OrderFormModal;
