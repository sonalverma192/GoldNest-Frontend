import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiShoppingBag, FiUser, FiPhone, FiMail, FiMapPin, FiInfo, FiClipboard } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { api } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { OrderContext } from '../context/OrderContext';
import Loader from '../components/common/Loader';
import PageHeader from '../components/common/PageHeader';

const OrderProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { placeOrder } = useContext(OrderContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);

  // Form states
  const [selectedWeight, setSelectedWeight] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');

  // Fetch product data on load
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${id}`);
        if (res.success && res.data) {
          setProduct(res.data);
          setSelectedWeight(res.data.minimumWeight || '');
        } else {
          toast.error('Product not found');
        }
      } catch (error) {
        toast.error('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  // Autofill user profile data when available
  useEffect(() => {
    if (user) {
      setCustomerName(user.fullName || '');
      setCustomerEmail(user.email || '');
      setCustomerPhone(user.phone || '');
    }
  }, [user]);

  // Live total estimation calculator
  const calculateEstimatedTotal = () => {
    if (!product || !quantity || !selectedWeight) return 0;
    const qty = Number(quantity);
    const weight = Number(selectedWeight);

    if (qty <= 0 || weight <= 0) return 0;

    const weightRange = product.maximumWeight - product.minimumWeight || 1;
    const weightPct = (weight - product.minimumWeight) / weightRange;
    const boundedPct = Math.max(0, Math.min(1, weightPct));

    const unitPrice = product.minimumPrice + (product.maximumPrice - product.minimumPrice) * boundedPct;
    return Math.round(unitPrice * qty * 100) / 100;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product) {
      toast.error('Product details not available');
      return;
    }

    // Required fields check
    if (
      !customerName.trim() ||
      !customerPhone.trim() ||
      !deliveryAddress.trim() ||
      !city.trim() ||
      !state.trim() ||
      !pincode.trim()
    ) {
      toast.error('Please enter all required contact and delivery details');
      return;
    }

    const qty = Number(quantity);
    const weight = Number(selectedWeight);

    // Numeric validations
    if (isNaN(qty) || qty <= 0) {
      toast.error('Quantity must be greater than zero');
      return;
    }

    if (qty > product.availableStock) {
      toast.error(`Quantity cannot exceed available stock of ${product.availableStock}`);
      return;
    }

    if (isNaN(weight) || weight <= 0) {
      toast.error('Weight must be greater than zero');
      return;
    }

    // Constraints bounds check
    if (weight < product.minimumWeight || weight > product.maximumWeight) {
      toast.error(`Weight must be between ${product.minimumWeight} and ${product.maximumWeight} ${product.weightUnit || 'Gram'}`);
      return;
    }

    setSubmitLoading(true);
    const combinedAddress = `${deliveryAddress.trim()}, ${city.trim()}, ${state.trim()} - ${pincode.trim()}`;

    try {
      const res = await placeOrder({
        productId: product._id,
        selectedWeight: weight,
        quantity: qty,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerAddress: combinedAddress,
        customerNotes: customerNotes.trim(),
      });

      if (res.success) {
        toast.success('Order Placed Successfully');
        navigate('/orders');
      }
    } catch (error) {
      toast.error(error.message || 'Order failed');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return <Loader skeleton count={3} />;
  }

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <div className="glass-card p-5 max-w-lg mx-auto">
          <h3 className="text-danger mb-3">Product Not Found</h3>
          <p className="text-secondary mb-4">The product ID is invalid or does not exist in our catalog database.</p>
          <button onClick={() => navigate('/products')} className="btn btn-gradient">
            <FiArrowLeft className="me-2" /> Back to Catalog
          </button>
        </div>
      </div>
    );
  }

  const estimatedTotal = calculateEstimatedTotal();

  return (
    <div>
      {/* Back button */}
      <div className="mb-4">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 text-secondary"
          style={{ fontSize: '0.9rem' }}
        >
          <FiArrowLeft /> Back
        </button>
      </div>

      <PageHeader
        title="Configure Your Order"
        description="Verify product specifications, enter your shipping address, and confirm checkout details."
      />

      <div className="row g-4 mt-2">
        {/* Left column: Product summary */}
        <div className="col-12 col-lg-5">
          <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between">
            <div>
              <div className="rounded-3 overflow-hidden mb-4" style={{ height: '260px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                <img
                  src={product.imageUrl}
                  alt={product.productName}
                  className="w-100 h-100"
                  style={{ objectFit: 'contain' }}
                />
              </div>

              <h4 className="font-weight-bold mb-1">{product.productName}</h4>
              <span className="badge rounded-pill bg-primary-glow text-primary border border-primary-glow mb-3">
                {product.category?.name || 'General Category'}
              </span>

              <p className="text-secondary mb-4" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                {product.description || 'No description available for this item.'}
              </p>

              <div className="border-top border-secondary-subtle pt-3">
                <div className="d-flex justify-content-between mb-2" style={{ fontSize: '0.88rem' }}>
                  <span className="text-secondary">Weight limits:</span>
                  <span className="text-primary font-weight-bold">
                    {product.minimumWeight}g - {product.maximumWeight}g
                  </span>
                </div>
                <div className="d-flex justify-content-between mb-2" style={{ fontSize: '0.88rem' }}>
                  <span className="text-secondary">Price range:</span>
                  <span className="text-primary font-weight-bold">
                    ${product.minimumPrice} - ${product.maximumPrice}
                  </span>
                </div>
                <div className="d-flex justify-content-between" style={{ fontSize: '0.88rem' }}>
                  <span className="text-secondary">Stock status:</span>
                  <span className={product.availableStock > 0 ? 'text-success' : 'text-danger'}>
                    {product.availableStock > 0 ? `${product.availableStock} items in stock` : 'Out of stock'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Form */}
        <div className="col-12 col-lg-7">
          <div className="glass-card p-4 p-sm-5">
            <h5 className="font-weight-bold mb-4 d-flex align-items-center gap-2">
              <FiShoppingBag className="text-primary" /> Delivery & Checkout Details
            </h5>

            <form onSubmit={handleSubmit}>
              <div className="row g-3 mb-3">
                {/* Customer Name */}
                <div className="col-12 col-sm-6">
                  <label className="form-label text-secondary">Recipient Name *</label>
                  <div className="input-group">
                    <span className="input-group-text border-0" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-muted)' }}>
                      <FiUser size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-input"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name"
                      required
                    />
                  </div>
                </div>

                {/* Email (Read Only or Prefilled) */}
                <div className="col-12 col-sm-6">
                  <label className="form-label text-secondary">Email Address *</label>
                  <div className="input-group">
                    <span className="input-group-text border-0" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-muted)' }}>
                      <FiMail size={14} />
                    </span>
                    <input
                      type="email"
                      className="form-control form-input"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="name@example.com"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-3">
                {/* Contact Phone */}
                <div className="col-12 col-sm-6">
                  <label className="form-label text-secondary">Contact Number *</label>
                  <div className="input-group">
                    <span className="input-group-text border-0" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-muted)' }}>
                      <FiPhone size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-input"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+1 555-0199"
                      required
                    />
                  </div>
                </div>

                {/* Read Only Product Details Reference */}
                <div className="col-12 col-sm-6">
                  <label className="form-label text-secondary">Product Name</label>
                  <input
                    type="text"
                    className="form-control form-input"
                    value={product.productName}
                    readOnly
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                {/* Weight selection */}
                <div className="col-12 col-sm-6">
                  <label className="form-label text-secondary">
                    Weight Selection ({product.weightUnit || 'Gram'}) *
                  </label>
                  <input
                    type="number"
                    className="form-control form-input"
                    value={selectedWeight}
                    onChange={(e) => setSelectedWeight(e.target.value)}
                    placeholder={`${product.minimumWeight} - ${product.maximumWeight}`}
                    min={product.minimumWeight}
                    max={product.maximumWeight}
                    required
                  />
                  <small className="text-muted" style={{ fontSize: '0.72rem' }}>
                    Allowed range: {product.minimumWeight}g - {product.maximumWeight}g
                  </small>
                </div>

                {/* Quantity selection */}
                <div className="col-12 col-sm-6">
                  <label className="form-label text-secondary">Quantity *</label>
                  <input
                    type="number"
                    className="form-control form-input"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                    min="1"
                    max={product.availableStock}
                    required
                  />
                  <small className="text-muted" style={{ fontSize: '0.72rem' }}>
                    Available stock: {product.availableStock} items
                  </small>
                </div>
              </div>

              {/* Delivery Address Details */}
              <div className="mb-3">
                <label className="form-label text-secondary">Delivery Address *</label>
                <div className="input-group">
                  <span className="input-group-text border-0" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-muted)' }}>
                    <FiMapPin size={14} />
                  </span>
                  <input
                    type="text"
                    className="form-control form-input"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Street Address, Apt / Suite Number"
                    required
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                {/* City */}
                <div className="col-12 col-sm-4">
                  <label className="form-label text-secondary">City *</label>
                  <input
                    type="text"
                    className="form-control form-input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    required
                  />
                </div>

                {/* State */}
                <div className="col-12 col-sm-4">
                  <label className="form-label text-secondary">State *</label>
                  <input
                    type="text"
                    className="form-control form-input"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="State"
                    required
                  />
                </div>

                {/* Pincode */}
                <div className="col-12 col-sm-4">
                  <label className="form-label text-secondary">Pincode / ZIP *</label>
                  <input
                    type="text"
                    className="form-control form-input"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Pincode"
                    required
                  />
                </div>
              </div>

              {/* Additional notes */}
              <div className="mb-4">
                <label className="form-label text-secondary">Additional Notes / Delivery Instructions</label>
                <div className="input-group">
                  <span className="input-group-text border-0" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-muted)' }}>
                    <FiClipboard size={14} />
                  </span>
                  <input
                    type="text"
                    className="form-control form-input"
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="e.g. Leave by reception desks"
                  />
                </div>
              </div>

              {/* Live estimated total display */}
              <div
                className="d-flex justify-content-between align-items-center p-3 rounded mb-4 text-white"
                style={{
                  backgroundColor: 'rgba(6, 182, 212, 0.08)',
                  border: '1px solid rgba(6, 182, 212, 0.25)',
                }}
              >
                <span style={{ fontSize: '0.85rem', color: '#06b6d4', fontWeight: 600 }}>
                  Estimated Total:
                </span>
                <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  ${estimatedTotal}
                </span>
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="btn btn-outline-secondary px-4 py-2"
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderProduct;
