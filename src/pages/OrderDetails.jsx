import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { OrderContext } from '../context/OrderContext';
import { AuthContext } from '../context/AuthContext';
import OrderTimeline from '../components/orders/OrderTimeline';
import OrderStatusBadge from '../components/orders/OrderStatusBadge';
import { FiArrowLeft, FiUser, FiMapPin, FiPhone, FiCalendar, FiDollarSign, FiInfo } from 'react-icons/fi';
import Loader from '../components/common/Loader';
import { motion } from 'framer-motion';

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { confirmOrder, rejectOrder, moveToInProgressOrder, completeOrder } = useContext(OrderContext);

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/orders/${id}`);
      if (res.success) {
        setOrder(res.data);
      }
    } catch (error) {
      console.error('Failed to load order details:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  if (loading) {
    return <Loader fullPage />;
  }

  if (!order) {
    return (
      <div className="text-center py-5 text-secondary">
        <h5>Order details could not be found.</h5>
        <button onClick={() => navigate('/orders')} className="btn btn-outline-secondary mt-3 text-white border-0">
          Back to Orders List
        </button>
      </div>
    );
  }

  const isAdmin = user?.role === 'admin';

  const handleAction = async (actionFn, label) => {
    if (window.confirm(`Are you sure you want to ${label} order #${order.orderNumber}?`)) {
      const success = await actionFn(order._id);
      if (success) {
        fetchOrderDetails();
      }
    }
  };

  return (
    <div>
      {/* Back Button */}
      <div className="mb-4">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 text-secondary"
          style={{ fontSize: '0.9rem' }}
        >
          <FiArrowLeft /> Back to Orders
        </button>
      </div>

      {/* Page Title */}
      <div className="mb-4 d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3">
        <div>
          <h2 className="text-white font-weight-bold m-0" style={{ fontWeight: 800 }}>
            Order details
          </h2>
          <span className="text-secondary font-monospace" style={{ fontSize: '0.85rem' }}>
            #{order.orderNumber}
          </span>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="row g-4">
        {/* Left Side: Summary and Customer Cards */}
        <div className="col-12 col-lg-8 d-flex flex-column gap-4">
          {/* Product details card */}
          <div className="glass-card p-4">
            <h5 className="text-white mb-4" style={{ fontWeight: 700 }}>
              Purchased Product
            </h5>

            <div className="d-flex flex-column flex-sm-row gap-4 align-items-sm-center">
              <img
                src={order.productImage}
                alt={order.productName}
                className="rounded-3 border border-secondary-subtle"
                style={{ width: '120px', height: '120px', objectFit: 'cover' }}
              />
              <div className="flex-grow-1">
                <h6 className="text-white font-weight-bold mb-1" style={{ fontSize: '1.05rem' }}>
                  {order.productName}
                </h6>
                <div className="d-flex flex-column gap-1.5 text-secondary mt-2.5" style={{ fontSize: '0.82rem' }}>
                  <div className="d-flex justify-content-between">
                    <span>Selected Weight:</span>
                    <span className="text-white">
                      {order.selectedWeight} {order.weightUnit}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Quantity Requested:</span>
                    <span className="text-white">{order.quantity} units</span>
                  </div>
                  <div className="d-flex justify-content-between pt-1 border-top border-secondary-subtle mt-1.5">
                    <span>Calculated Total:</span>
                    <span className="text-white font-weight-bold" style={{ color: '#06b6d4' }}>
                      ${order.calculatedPrice}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery & Customer details card */}
          <div className="glass-card p-4">
            <h5 className="text-white mb-4" style={{ fontWeight: 700 }}>
              Customer & Delivery details
            </h5>

            <div className="d-flex flex-column gap-3 text-secondary" style={{ fontSize: '0.88rem' }}>
              <div className="d-flex align-items-center gap-3">
                <FiUser className="text-primary" size={16} />
                <div>
                  <span className="d-block text-muted" style={{ fontSize: '0.72rem' }}>RECIPIENT NAME</span>
                  <span className="text-white">{order.customerName}</span>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <FiPhone className="text-primary" size={16} />
                <div>
                  <span className="d-block text-muted" style={{ fontSize: '0.72rem' }}>CONTACT NUMBER</span>
                  <span className="text-white">{order.customerPhone}</span>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <FiMapPin className="text-primary" size={16} />
                <div>
                  <span className="d-block text-muted" style={{ fontSize: '0.72rem' }}>DELIVERY ADDRESS</span>
                  <span className="text-white">{order.customerAddress}</span>
                </div>
              </div>

              {order.customerNotes && (
                <div className="d-flex align-items-center gap-3">
                  <FiInfo className="text-primary" size={16} />
                  <div>
                    <span className="d-block text-muted" style={{ fontSize: '0.72rem' }}>ADDITIONAL NOTES</span>
                    <span className="text-white">{order.customerNotes}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Admin modifications buttons */}
          {isAdmin && (
            <div className="glass-card p-4">
              <h5 className="text-white mb-3" style={{ fontWeight: 700 }}>
                Workflow Action Buttons
              </h5>
              <div className="d-flex flex-wrap gap-2">
                {order.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleAction(confirmOrder, 'approve')}
                      className="btn btn-primary px-4 py-2"
                      style={{ backgroundColor: '#4f46e5', border: 'none' }}
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleAction(rejectOrder, 'reject')}
                      className="btn btn-danger px-4 py-2"
                    >
                      Reject
                    </button>
                  </>
                )}

                {order.status === 'confirmed' && (
                  <button
                    onClick={() => handleAction(moveToInProgressOrder, 'move to in progress')}
                    className="btn btn-primary px-4 py-2"
                    style={{ backgroundColor: '#a855f7', border: 'none' }}
                  >
                    Move to In Progress
                  </button>
                )}

                {order.status === 'inProgress' && (
                  <button
                    onClick={() => handleAction(completeOrder, 'complete')}
                    className="btn btn-success px-4 py-2"
                    style={{ backgroundColor: '#22c55e', border: 'none' }}
                  >
                    Complete
                  </button>
                )}

                {['completed', 'rejected'].includes(order.status) && (
                  <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                    This order is finalized and cannot be modified.
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Timeline steps */}
        <div className="col-12 col-lg-4">
          <div className="glass-card p-4">
            <h5 className="text-white mb-4" style={{ fontWeight: 700 }}>
              Fulfillment Timeline
            </h5>
            <OrderTimeline order={order} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
