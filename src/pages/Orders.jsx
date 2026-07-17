import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { OrderContext } from '../context/OrderContext';
import OrderStatusBadge from '../components/orders/OrderStatusBadge';
import OrderFormModal from '../components/orders/OrderFormModal';
import ConfirmationDialog from '../components/common/ConfirmationDialog';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import { FiShoppingBag, FiInfo, FiTrash2, FiClock, FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Orders = () => {
  const { user } = useContext(AuthContext);
  const {
    orders,
    myOrders,
    loading,
    page,
    setPage,
    statusFilter,
    setStatusFilter,
    search,
    setSearch,
    fetchOrders,
    fetchMyOrders,
    confirmOrder,
    rejectOrder,
    moveToInProgressOrder,
    completeOrder,
    cancelOrder,
  } = useContext(OrderContext);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';

  // Order placing modal triggers
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState('');

  // Confirmation modal triggers
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [confirmLabel, setConfirmLabel] = useState('');
  const [confirmAction, setConfirmAction] = useState(null);
  const [targetId, setTargetId] = useState('');

  useEffect(() => {
    const prodId = searchParams.get('productId');
    if (prodId) {
      setSelectedProductId(prodId);
      setIsOrderFormOpen(true);
      // Clean query params so modal won't re-open on reload
      setSearchParams({});
    }

    const statusParam = searchParams.get('status');
    if (statusParam) {
      setStatusFilter(statusParam);
      setSearchParams({});
    }
  }, [searchParams, setSearchParams, setStatusFilter]);

  const triggerConfirmation = (id, label, actionFn) => {
    setTargetId(id);
    setConfirmLabel(label);
    setConfirmAction(() => actionFn);
    setIsConfirmOpen(true);
  };

  const handleExecuteAction = async () => {
    if (confirmAction && targetId) {
      await confirmAction(targetId);
      setIsConfirmOpen(false);
      setConfirmAction(null);
      setTargetId('');
    }
  };

  if (loading) {
    return <Loader skeleton count={3} />;
  }

  const activeOrders = isAdmin ? orders : myOrders;

  return (
    <div>
      {/* Page Header */}
      <div className="mb-4">
        <h2 className="text-white font-weight-bold" style={{ fontWeight: 800 }}>
          Orders Dashboard
        </h2>
        <p className="text-secondary">
          {isAdmin
            ? 'Manage all customer checkouts, review weights, and update fulfillment tracking.'
            : 'Review shipment progress and view details of your placed orders.'}
        </p>
      </div>

      {/* Admin Filters Area */}
      {isAdmin && (
        <div className="glass-card p-4 mb-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
          {/* Search bar */}
          <div className="input-group w-100" style={{ maxWidth: '340px' }}>
            <span className="input-group-text border-0" style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8' }}>
              <FiSearch size={16} />
            </span>
            <input
              type="text"
              className="form-control form-input border-0"
              placeholder="Search by order number or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ maxWidth: '200px' }}
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="inProgress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      )}

      {/* Listing Content */}
      {activeOrders.length === 0 ? (
        <EmptyState
          title="No Orders Found"
          description={
            isAdmin
              ? 'No client transactions currently fit this status.'
              : 'You have not checked out any items yet. Explore products to place an order!'
          }
          icon={<FiShoppingBag size={48} className="text-secondary" />}
        />
      ) : (
        <div className="glass-card p-4">
          <div className="premium-table-container">
            <table className="premium-table">
              <thead>
                <tr>
                  <th>Order Number</th>
                  <th>Product</th>
                  {isAdmin && <th>Customer</th>}
                  <th>Quantity</th>
                  <th>Weight</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {activeOrders.map((order) => (
                  <tr key={order._id}>
                    <td className="font-monospace text-secondary" style={{ fontSize: '0.8rem' }}>
                      #{order.orderNumber}
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={order.productImage}
                          alt={order.productName}
                          className="rounded"
                          style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                        />
                        <span className="font-weight-bold text-truncate" style={{ maxWidth: '140px' }}>
                          {order.productName}
                        </span>
                      </div>
                    </td>
                    {isAdmin && (
                      <td style={{ fontSize: '0.85rem' }}>
                        {order.userId?.fullName || order.customerName}
                      </td>
                    )}
                    <td>{order.quantity}</td>
                    <td style={{ fontSize: '0.85rem' }}>
                      {order.selectedWeight} {order.weightUnit}
                    </td>
                    <td className="font-weight-bold text-white">${order.calculatedPrice}</td>
                    <td>
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="text-muted" style={{ fontSize: '0.8rem' }}>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                        {/* View Details details button */}
                        <button
                          onClick={() => navigate(`/orders/${order._id}`)}
                          className="btn btn-sm btn-dark p-2 border-0"
                          style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}
                          title="View Details"
                        >
                          <FiInfo size={14} className="text-white" />
                        </button>

                        {/* Customer Cancel Button for pending ones */}
                        {!isAdmin && order.status === 'pending' && (
                          <button
                            onClick={() => triggerConfirmation(order._id, 'cancel pending', cancelOrder)}
                            className="btn btn-sm btn-danger py-1 px-2.5"
                            style={{ fontSize: '0.75rem', fontWeight: 600 }}
                          >
                            Cancel
                          </button>
                        )}

                        {/* Admin Action flow switches */}
                        {isAdmin && (
                          <>
                            {order.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => triggerConfirmation(order._id, 'approve', confirmOrder)}
                                  className="btn btn-sm btn-primary py-1 px-2 border-0"
                                  style={{ backgroundColor: '#4f46e5', fontSize: '0.72rem' }}
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => triggerConfirmation(order._id, 'reject', rejectOrder)}
                                  className="btn btn-sm btn-danger py-1 px-2 border-0"
                                  style={{ fontSize: '0.72rem' }}
                                >
                                  Reject
                                </button>
                              </>
                            )}

                            {order.status === 'confirmed' && (
                              <button
                                onClick={() => triggerConfirmation(order._id, 'move to in progress', moveToInProgressOrder)}
                                className="btn btn-sm btn-warning py-1 px-2 border-0"
                                style={{ backgroundColor: '#a855f7', color: '#fff', fontSize: '0.72rem' }}
                              >
                                Move to In Progress
                              </button>
                            )}

                            {order.status === 'inProgress' && (
                              <button
                                onClick={() => triggerConfirmation(order._id, 'complete', completeOrder)}
                                className="btn btn-sm btn-success py-1 px-2 border-0"
                                style={{ backgroundColor: '#22c55e', fontSize: '0.72rem' }}
                              >
                                Complete
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Placing Modal overlay */}
      <OrderFormModal
        isOpen={isOrderFormOpen}
        onClose={() => setIsOrderFormOpen(false)}
        productId={selectedProductId}
        onRefresh={isAdmin ? fetchOrders : fetchMyOrders}
      />

      {/* Confirmation Dialog overlay */}
      <ConfirmationDialog
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setConfirmAction(null);
          setTargetId('');
        }}
        onConfirm={handleExecuteAction}
        title="Confirm Status Change?"
        message={`Are you sure you want to ${confirmLabel} this order? This change will notify the user instantly.`}
      />
    </div>
  );
};

export default Orders;
