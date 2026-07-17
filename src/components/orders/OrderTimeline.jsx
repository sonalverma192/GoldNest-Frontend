import React from 'react';
import { FiCheck, FiClock, FiX, FiActivity, FiTruck } from 'react-icons/fi';

const OrderTimeline = ({ order }) => {
  const steps = [
    {
      title: 'Order Placed',
      desc: 'Order registered in pending status',
      date: order.createdAt,
      active: true,
      completed: true,
      icon: <FiClock size={16} />,
    },
    {
      title: 'Order Confirmed',
      desc: order.confirmedAt 
        ? `Confirmed by admin` 
        : 'Awaiting admin review verification',
      date: order.confirmedAt,
      active: !!order.confirmedAt || order.status === 'pending',
      completed: !!order.confirmedAt,
      icon: <FiCheck size={16} />,
    },
    {
      title: 'In Progress',
      desc: order.status === 'inProgress' || order.status === 'completed'
        ? 'Prepping package and processing logistics'
        : 'Pending confirmation confirmation',
      date: order.status === 'inProgress' || order.status === 'completed' ? (order.updatedAt) : null,
      active: order.status === 'inProgress' || order.status === 'completed',
      completed: order.status === 'inProgress' || order.status === 'completed',
      icon: <FiTruck size={16} />,
    },
    {
      title: order.status === 'rejected' ? 'Order Rejected' : 'Order Delivered',
      desc: order.status === 'rejected' 
        ? `Rejected: Stock allocation returned`
        : order.completedAt 
          ? `Delivered to recipient address` 
          : 'Pending dispatch dispatch',
      date: order.completedAt || order.rejectedAt,
      active: order.status === 'completed' || order.status === 'rejected',
      completed: order.status === 'completed' || order.status === 'rejected',
      icon: order.status === 'rejected' ? <FiX size={16} /> : <FiCheck size={16} />,
      isError: order.status === 'rejected',
    },
  ];

  return (
    <div className="p-3">
      <div className="position-relative">
        {/* Timeline Line bar */}
        <div
          className="position-absolute start-4 top-0 h-100"
          style={{ width: '2px', backgroundColor: 'rgba(255,255,255,0.06)', zIndex: 1, left: '23px' }}
        />

        <div className="d-flex flex-column gap-4">
          {steps.map((step, idx) => {
            const stepColor = step.isError 
              ? '#ef4444' 
              : step.completed 
                ? '#22c55e' 
                : step.active 
                  ? '#3b82f6' 
                  : '#475569';

            return (
              <div key={idx} className="d-flex gap-4 align-items-start position-relative" style={{ zIndex: 2 }}>
                {/* Node icon circle */}
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: '46px',
                    height: '46px',
                    backgroundColor: step.completed ? 'rgba(34,197,94,0.1)' : 'rgba(15,23,42,0.95)',
                    border: `2px solid ${stepColor}`,
                    color: stepColor,
                  }}
                >
                  {step.icon}
                </div>

                {/* Info Text details */}
                <div className="pt-1">
                  <h6 className="text-white font-weight-bold mb-1" style={{ fontSize: '0.92rem' }}>
                    {step.title}
                  </h6>
                  <p className="text-secondary mb-1" style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>
                    {step.desc}
                  </p>
                  {step.date && (
                    <small className="text-muted font-monospace" style={{ fontSize: '0.72rem' }}>
                      {new Date(step.date).toLocaleString()}
                    </small>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrderTimeline;
