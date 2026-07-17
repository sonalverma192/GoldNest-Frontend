import React from 'react';
import { motion } from 'framer-motion';

const AnalyticsCharts = ({ stats }) => {
  const validOrders = (stats.orders || []).filter(order => order.product && order.user);

  // Simple Mock/Calculated values for Monthly Orders (Jan-June)
  const monthlyData = [
    { label: 'Jan', val: Math.round(validOrders.length * 0.15) || 12 },
    { label: 'Feb', val: Math.round(validOrders.length * 0.18) || 15 },
    { label: 'Mar', val: Math.round(validOrders.length * 0.22) || 20 },
    { label: 'Apr', val: Math.round(validOrders.length * 0.28) || 24 },
    { label: 'May', val: Math.round(validOrders.length * 0.35) || 30 },
    { label: 'Jun', val: validOrders.length || 35 },
  ];

  const maxVal = Math.max(...monthlyData.map((d) => d.val)) || 10;

  // Donut chart calculations for order status counts
  const pending = stats.pendingOrdersCount || 0;
  const confirmed = stats.confirmedOrdersCount || 0;
  const inProgress = stats.inProgressOrdersCount || 0;
  const completed = stats.completedOrdersCount || 0;
  const rejected = stats.rejectedOrdersCount || 0;
  const total = pending + confirmed + inProgress + completed + rejected;

  const pctPending = total > 0 ? (pending / total) * 100 : 0;
  const pctConfirmed = total > 0 ? (confirmed / total) * 100 : 0;
  const pctInProgress = total > 0 ? (inProgress / total) * 100 : 0;
  const pctCompleted = total > 0 ? (completed / total) * 100 : 0;
  const pctRejected = total > 0 ? (rejected / total) * 100 : 0;

  const offsetPending = 25;
  const offsetCompleted = offsetPending - pctPending;
  const offsetConfirmed = offsetCompleted - pctCompleted;
  const offsetInProgress = offsetConfirmed - pctConfirmed;
  const offsetRejected = offsetInProgress - pctInProgress;

  return (
    <div className="row g-4 mt-2 mb-5">
      {/* Chart 1: Monthly Orders (Dynamic animated SVG Bars) */}
      <div className="col-12 col-md-6">
        <div className="glass-card p-4 h-100">
          <h6 className="text-white font-weight-bold mb-4" style={{ fontWeight: 700 }}>
            Monthly Order Fulfillments
          </h6>
          
          <div className="d-flex align-items-end justify-content-between pt-4" style={{ height: '200px' }}>
            {monthlyData.map((item, idx) => {
              const pctHeight = (item.val / maxVal) * 100;
              return (
                <div key={idx} className="d-flex flex-column align-items-center flex-grow-1">
                  <span className="text-secondary mb-2" style={{ fontSize: '0.75rem' }}>
                    {item.val}
                  </span>
                  
                  {/* Neon Bar */}
                  <div
                    className="w-50 rounded-top"
                    style={{
                      height: '140px',
                      backgroundColor: 'rgba(255,255,255,0.02)',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${pctHeight}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1 }}
                      className="position-absolute bottom-0 start-0 w-100 rounded-top"
                      style={{
                        background: 'linear-gradient(to top, #4f46e5, #06b6d4)',
                        boxShadow: '0 0 12px rgba(6,182,212,0.3)',
                      }}
                    />
                  </div>

                  <span className="text-muted mt-2" style={{ fontSize: '0.75rem' }}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Chart 2: Order Status Distribution (Dynamic SVG Donut Chart) */}
      <div className="col-12 col-md-6">
        <div className="glass-card p-4 h-100">
          <h6 className="text-white font-weight-bold mb-4" style={{ fontWeight: 700 }}>
            Order Status Distributions
          </h6>

          <div className="d-flex flex-column flex-sm-row align-items-center justify-content-around gap-4 pt-3">
            {/* SVG Donut Circle */}
            <div className="position-relative" style={{ width: '150px', height: '150px' }}>
              <svg width="100%" height="100%" viewBox="0 0 42 42" className="donut">
                <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="4" />
                
                {/* Pending (Yellow) */}
                {pctPending > 0 && (
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#eab308"
                    strokeWidth="4"
                    strokeDasharray={`${pctPending} ${100 - pctPending}`}
                    strokeDashoffset={offsetPending}
                  />
                )}

                {/* Completed (Green) */}
                {pctCompleted > 0 && (
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#22c55e"
                    strokeWidth="4"
                    strokeDasharray={`${pctCompleted} ${100 - pctCompleted}`}
                    strokeDashoffset={offsetCompleted}
                  />
                )}

                {/* Confirmed (Blue) */}
                {pctConfirmed > 0 && (
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#3b82f6"
                    strokeWidth="4"
                    strokeDasharray={`${pctConfirmed} ${100 - pctConfirmed}`}
                    strokeDashoffset={offsetConfirmed}
                  />
                )}

                {/* In Progress (Orange) */}
                {pctInProgress > 0 && (
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#f97316"
                    strokeWidth="4"
                    strokeDasharray={`${pctInProgress} ${100 - pctInProgress}`}
                    strokeDashoffset={offsetInProgress}
                  />
                )}

                {/* Rejected (Red) */}
                {pctRejected > 0 && (
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#ef4444"
                    strokeWidth="4"
                    strokeDasharray={`${pctRejected} ${100 - pctRejected}`}
                    strokeDashoffset={offsetRejected}
                  />
                )}
              </svg>

              <div
                className="position-absolute top-50 start-50 translate-middle text-center text-white"
                style={{ fontSize: '1.25rem', fontWeight: 800 }}
              >
                {total}
                <span className="d-block text-muted" style={{ fontSize: '0.65rem', fontWeight: 600, marginTop: '2px' }}>
                  TOTAL ORDERS
                </span>
              </div>
            </div>

            {/* Labels Legend */}
            <div className="d-flex flex-column gap-2" style={{ minWidth: '180px' }}>
              <div className="d-flex align-items-center justify-content-between w-100">
                <span className="text-secondary d-flex align-items-center gap-1.5" style={{ fontSize: '0.8rem' }}>
                  <span className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#eab308' }} />
                  Pending
                </span>
                <span className="flex-grow-1 mx-2" style={{ borderBottom: '1px dotted rgba(255,255,255,0.15)', alignSelf: 'stretch', marginBottom: '6px' }}></span>
                <span className="text-white font-weight-bold" style={{ fontSize: '0.85rem' }}>{pending}</span>
              </div>

              <div className="d-flex align-items-center justify-content-between w-100">
                <span className="text-secondary d-flex align-items-center gap-1.5" style={{ fontSize: '0.8rem' }}>
                  <span className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#3b82f6' }} />
                  Confirmed
                </span>
                <span className="flex-grow-1 mx-2" style={{ borderBottom: '1px dotted rgba(255,255,255,0.15)', alignSelf: 'stretch', marginBottom: '6px' }}></span>
                <span className="text-white font-weight-bold" style={{ fontSize: '0.85rem' }}>{confirmed}</span>
              </div>

              <div className="d-flex align-items-center justify-content-between w-100">
                <span className="text-secondary d-flex align-items-center gap-1.5" style={{ fontSize: '0.8rem' }}>
                  <span className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#f97316' }} />
                  In Progress
                </span>
                <span className="flex-grow-1 mx-2" style={{ borderBottom: '1px dotted rgba(255,255,255,0.15)', alignSelf: 'stretch', marginBottom: '6px' }}></span>
                <span className="text-white font-weight-bold" style={{ fontSize: '0.85rem' }}>{inProgress}</span>
              </div>

              <div className="d-flex align-items-center justify-content-between w-100">
                <span className="text-secondary d-flex align-items-center gap-1.5" style={{ fontSize: '0.8rem' }}>
                  <span className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#22c55e' }} />
                  Completed
                </span>
                <span className="flex-grow-1 mx-2" style={{ borderBottom: '1px dotted rgba(255,255,255,0.15)', alignSelf: 'stretch', marginBottom: '6px' }}></span>
                <span className="text-white font-weight-bold" style={{ fontSize: '0.85rem' }}>{completed}</span>
              </div>

              <div className="d-flex align-items-center justify-content-between w-100">
                <span className="text-secondary d-flex align-items-center gap-1.5" style={{ fontSize: '0.8rem' }}>
                  <span className="rounded-circle" style={{ width: '8px', height: '8px', backgroundColor: '#ef4444' }} />
                  Rejected
                </span>
                <span className="flex-grow-1 mx-2" style={{ borderBottom: '1px dotted rgba(255,255,255,0.15)', alignSelf: 'stretch', marginBottom: '6px' }}></span>
                <span className="text-white font-weight-bold" style={{ fontSize: '0.85rem' }}>{rejected}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
