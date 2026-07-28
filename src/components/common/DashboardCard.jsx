import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiArrowUpRight } from 'react-icons/fi';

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

  // Generate deterministic trend value based on the numeric value
  const numVal = parseInt(value) || 0;
  const trendPercent = numVal > 0 ? (numVal % 15) + 3 : 5;
  const progressPercent = numVal > 0 ? Math.min((numVal * 4) % 40 + 55, 95) : 45;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={onClick ? { scale: 0.98 } : {}}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`glass-card p-4 d-flex flex-column justify-content-between h-100 ${onClick ? 'cursor-pointer' : ''}`}
      style={{ cursor: onClick ? 'pointer' : 'default', borderTop: '4px solid var(--primary)' }}
    >
      <div>
        {/* Card Header Row */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="text-secondary" style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {title}
          </span>
          <div 
            className="p-2.5 rounded-3 d-flex align-items-center justify-content-center" 
            style={{ 
              backgroundColor: 'var(--primary-glow)', 
              color: 'var(--primary)',
            }}
          >
            {icon}
          </div>
        </div>

        {/* Card Value and Trend Badge */}
        <div className="d-flex align-items-baseline gap-2 mb-3">
          <h3 className="m-0 font-weight-bold" style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {value}
          </h3>
          <span 
            className="badge d-inline-flex align-items-center gap-1"
            style={{ 
              fontSize: '0.72rem', 
              backgroundColor: 'rgba(16, 185, 129, 0.12)', 
              color: '#10b981',
              padding: '4px 8px',
              borderRadius: '6px'
            }}
          >
            <FiTrendingUp size={12} />
            <span>+{trendPercent}%</span>
          </span>
        </div>

        {/* Progress Bar simulation */}
        <div className="progress mb-3" style={{ height: '6px', backgroundColor: 'var(--border-light)', borderRadius: '3px' }}>
          <div 
            className="progress-bar" 
            role="progressbar" 
            style={{ 
              width: `${progressPercent}%`, 
              background: 'linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)',
              borderRadius: '3px' 
            }} 
            aria-valuenow={progressPercent} 
            aria-valuemin="0" 
            aria-valuemax="100"
          />
        </div>
      </div>

      {/* Footer descriptor */}
      {description && (
        <div className="d-flex align-items-center justify-content-between mt-auto pt-2 border-top border-secondary-subtle">
          <small className="text-secondary" style={{ fontSize: '0.75rem' }}>
            {description}
          </small>
          <FiArrowUpRight size={14} className="text-secondary" />
        </div>
      )}
    </motion.div>
  );
};

export default DashboardCard;
