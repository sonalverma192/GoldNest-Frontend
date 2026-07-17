import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { NotificationContext } from '../context/NotificationContext';
import { FiBell, FiTrash2, FiCheck, FiCheckSquare, FiCalendar, FiClock } from 'react-icons/fi';
import PageHeader from '../components/common/PageHeader';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import { motion } from 'framer-motion';

const Notifications = () => {
  const {
    notifications,
    unreadCount,
    loading,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useContext(NotificationContext);

  const navigate = useNavigate();

  if (loading) {
    return <Loader skeleton count={4} />;
  }

  const handleNotificationClick = (item) => {
    // Mark as read
    if (!item.isRead) {
      markAsRead(item._id);
    }
    // Redirect if it links to an order ID
    if (item.orderId) {
      navigate(`/orders/${item.orderId}`);
    }
  };

  const getIconColor = (type) => {
    switch (type) {
      case 'New Order':
        return '#3b82f6';
      case 'Order Confirmed':
        return '#10b981';
      case 'Order Rejected':
        return '#ef4444';
      case 'Order In Progress':
        return '#a855f7';
      case 'Order Completed':
        return '#10b981';
      default:
        return '#64748b';
    }
  };

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        title="Notification Center"
        description="Stay updated with order actions, approvals and delivery status modifications."
        action={
          notifications.some((n) => !n.isRead) && (
            <button
              onClick={markAllAsRead}
              className="btn btn-gradient d-flex align-items-center gap-2 px-4 py-2.5"
            >
              <FiCheckSquare size={16} />
              <span>Mark All Read</span>
            </button>
          )
        }
      />

      {/* Unread Alert banner */}
      {unreadCount > 0 && (
        <div
          className="alert text-white d-flex align-items-center gap-2 px-4 py-3 mb-4 rounded-3"
          style={{ backgroundColor: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.2)' }}
        >
          <FiBell size={18} className="text-primary" />
          <span style={{ fontSize: '0.9rem' }}>
            You have <strong>{unreadCount}</strong> unread notifications awaiting review.
          </span>
        </div>
      )}

      {/* Notification Lists */}
      {notifications.length === 0 ? (
        <EmptyState
          title="Notification inbox is empty"
          description="We will notify you here when order statuses update or checkout forms are placed."
          icon={<FiBell size={48} className="text-secondary" />}
        />
      ) : (
        <div className="d-flex flex-column gap-3">
          {notifications.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`glass-card p-4 d-flex align-items-start justify-content-between gap-3 cursor-pointer ${
                !item.isRead ? 'border-primary' : ''
              }`}
              style={{
                backgroundColor: item.isRead ? 'rgba(15, 23, 42, 0.6)' : 'rgba(99, 102, 241, 0.04)',
                borderLeft: !item.isRead ? '4px solid #4f46e5' : '1px solid rgba(255,255,255,0.08)',
              }}
              onClick={() => handleNotificationClick(item)}
            >
              <div className="d-flex gap-3 align-items-start">
                {/* Visual Circle Indicator */}
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center mt-0.5"
                  style={{
                    width: '38px',
                    height: '38px',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    border: `1px solid ${getIconColor(item.type)}`,
                    color: getIconColor(item.type),
                  }}
                >
                  <FiBell size={16} />
                </div>

                <div>
                  <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                    <span className="text-white font-weight-bold" style={{ fontSize: '0.92rem', fontWeight: 600 }}>
                      {item.title}
                    </span>
                    <span
                      className="badge rounded-pill"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.04)',
                        color: getIconColor(item.type),
                        fontSize: '0.65rem',
                        border: `1px solid ${getIconColor(item.type)}`,
                      }}
                    >
                      {item.type}
                    </span>
                  </div>
                  
                  <p className="text-secondary mb-2" style={{ fontSize: '0.85rem', lineHeight: 1.4 }}>
                    {item.message}
                  </p>

                  <div className="d-flex align-items-center gap-1 text-muted" style={{ fontSize: '0.75rem' }}>
                    <FiClock size={12} />
                    <span>{new Date(item.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="d-flex gap-2" onClick={(e) => e.stopPropagation()}>
                {!item.isRead && (
                  <button
                    onClick={() => markAsRead(item._id)}
                    className="btn btn-sm btn-dark p-2 border-0"
                    style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}
                    title="Mark as Read"
                  >
                    <FiCheck size={14} className="text-success" />
                  </button>
                )}
                <button
                  onClick={() => deleteNotification(item._id)}
                  className="btn btn-sm btn-dark p-2 border-0"
                  style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}
                  title="Delete Notification"
                >
                  <FiTrash2 size={14} className="text-danger" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
