import React from 'react';
import { motion } from 'framer-motion';

const DashboardCard = ({ 
  icon, 
  title, 
  value, 
  description, 
  loading = false,
  onClick
}) => {
  if (loading) {
    return (
      <div className="glass-card p-4">
        <div className="skeleton mb-3" style={{ height: '24px', width: '60%' }} />
        <div className="skeleton mb-2" style={{ height: '36px', width: '40%' }} />
        <div className="skeleton" style={{ height: '16px', width: '80%' }} />
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={onClick ? { scale: 0.98 } : {}}
      transition={{ type: 'spring', stiffness: 300 }}
      onClick={onClick}
      className={`glass-card p-4 d-flex align-items-center justify-content-between h-100 ${onClick ? 'cursor-pointer' : ''}`}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div>
        <span className="text-secondary d-block mb-1" style={{ fontSize: '0.85rem', fontWeight: 500 }}>
          {title}
        </span>
        <h3 className="m-0 text-white font-weight-bold" style={{ fontSize: '1.8rem', fontWeight: 800 }}>
          {value}
        </h3>
        {description && (
          <small className="text-muted mt-2 d-block" style={{ fontSize: '0.75rem' }}>
            {description}
          </small>
        )}
      </div>
      <div 
        className="p-3 rounded-3" 
        style={{ 
          backgroundColor: 'rgba(255,255,255,0.03)', 
          color: '#4f46e5',
          border: '1px solid rgba(255,255,255,0.05)'
        }}
      >
        {icon}
      </div>
    </motion.div>
  );
};

export default DashboardCard;
