import React from 'react';
import Breadcrumb from './Breadcrumb';

const PageHeader = ({ title, description, action, actionButton, customBreadcrumbs }) => {
  const displayAction = action || actionButton;
  return (
    <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
      <div>
        <Breadcrumb customItems={customBreadcrumbs} />
        <h2 className="text-white font-weight-bold m-0" style={{ fontWeight: 800 }}>
          {title}
        </h2>
        {description && <p className="text-secondary mt-1 mb-0">{description}</p>}
      </div>
      {displayAction && <div>{displayAction}</div>}
    </div>
  );
};

export default PageHeader;
