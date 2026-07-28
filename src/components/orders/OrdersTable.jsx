import React from 'react';
import { FiShoppingBag } from 'react-icons/fi';
import styles from './OrdersTable.module.css';

const OrdersTable = ({ orders, isAdmin }) => {
  const recentOrders = (orders || [])
    .filter((o) => o.product && o.user)
    .slice(0, 5);

  if (recentOrders.length === 0) {
    return (
      <div className={styles.emptyState}>
        <FiShoppingBag className={styles.emptyIcon} />
        <p className="m-0">No recent orders found.</p>
      </div>
    );
  }

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending':
        return styles.statusPending;
      case 'confirmed':
        return styles.statusConfirmed;
      case 'inProgress':
      case 'in-progress':
        return styles.statusInProgress;
      case 'completed':
        return styles.statusCompleted;
      case 'rejected':
        return styles.statusRejected;
      default:
        return styles.statusPending;
    }
  };

  const getStatusLabel = (status) => {
    if (status === 'inProgress' || status === 'in-progress') return 'In Progress';
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead className={styles.thead}>
          <tr>
            <th className={styles.th}>Product</th>
            <th className={styles.th}>Quantity</th>
            <th className={styles.th}>{isAdmin ? 'Customer' : 'Weight Selection'}</th>
            <th className={styles.th}>Status</th>
            <th className={styles.th}>Date</th>
          </tr>
        </thead>
        <tbody>
          {recentOrders.map((order) => {
            const prodName = order.product?.name || order.product?.productName || 'Deleted Product';
            const prodImg = order.product?.image || order.product?.imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=80&q=80';
            
            return (
              <tr key={order._id} className={styles.tr}>
                <td className={styles.td}>
                  <div className={styles.productCell}>
                    <img src={prodImg} alt={prodName} className={styles.productImg} />
                    <span className={styles.productName}>{prodName}</span>
                  </div>
                </td>
                <td className={styles.td}>{order.quantity}</td>
                <td className={styles.td}>
                  {isAdmin ? order.user?.fullName : `${order.selectedWeight}g`}
                </td>
                <td className={styles.td}>
                  <span className={`${styles.statusBadge} ${getStatusClass(order.status)}`}>
                    {getStatusLabel(order.status)}
                  </span>
                </td>
                <td className={styles.td} style={{ fontSize: '0.8rem', opacity: 0.8 }}>
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersTable;
