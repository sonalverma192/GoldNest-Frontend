import React from 'react';

const OrderStatusBadge = ({ status }) => {
  const getStatusClass = () => {
    switch (status) {
      case 'pending':
        return 'pending';
      case 'confirmed':
        return 'confirmed';
      case 'inProgress':
        return 'in-progress';
      case 'completed':
        return 'completed';
      case 'rejected':
        return 'rejected';
      default:
        return '';
    }
  };

  const getStatusLabel = () => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'confirmed':
        return 'Confirmed';
      case 'inProgress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'rejected':
        return 'Rejected';
      default:
        return status;
    }
  };

  return (
    <span className={`status-badge-premium ${getStatusClass()}`}>
      {getStatusLabel()}
    </span>
  );
};

export default OrderStatusBadge;
