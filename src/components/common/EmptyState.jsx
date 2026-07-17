import React from 'react';
import { FiInbox } from 'react-icons/fi';

const EmptyState = ({ 
  title = 'No Data Available', 
  description, 
  icon = <FiInbox size={48} />, 
  actionButton 
}) => {
  return (
    <div className="glass-card text-center py-5 px-4 text-secondary">
      <div className="mb-3 text-muted d-flex justify-content-center">{icon}</div>
      <h4 className="text-white font-weight-bold">{title}</h4>
      {description && (
        <p className="m-0 mt-2 text-secondary mx-auto" style={{ fontSize: '0.9rem', maxWidth: '400px' }}>
          {description}
        </p>
      )}
      {actionButton && <div className="mt-4">{actionButton}</div>}
    </div>
  );
};

export default EmptyState;
