import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Breadcrumb = ({ customItems }) => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  const renderItems = customItems || [
    { label: 'Home', to: '/' },
    ...pathnames.map((value, index) => ({
      label: value.charAt(0).toUpperCase() + value.slice(1),
      to: `/${pathnames.slice(0, index + 1).join('/')}`
    }))
  ];

  if (renderItems.length === 0) return null;

  return (
    <nav aria-label="breadcrumb" className="mb-2">
      <ol className="breadcrumb m-0" style={{ fontSize: '0.8rem' }}>
        {renderItems.map((item, index) => {
          const last = index === renderItems.length - 1;
          return last ? (
            <li key={index} className="breadcrumb-item active text-white" aria-current="page">
              {item.label}
            </li>
          ) : (
            <li key={index} className="breadcrumb-item">
              <Link to={item.to} className="text-secondary text-decoration-none" style={{ transition: 'var(--transition-smooth)' }}>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
