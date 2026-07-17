import React from 'react';

const Loader = ({ fullPage = false, skeleton = false, count = 3 }) => {
  if (skeleton) {
    return (
      <div className="w-100 py-3">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="skeleton mb-3" style={{ height: '70px', opacity: 0.7 - index * 0.15 }} />
        ))}
      </div>
    );
  }

  if (fullPage) {
    return (
      <div
        className="d-flex justify-content-center align-items-center position-fixed w-100 h-100 top-0 start-0"
        style={{
          backgroundColor: '#090d16',
          zIndex: 9999,
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="text-center">
          <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-secondary" style={{ letterSpacing: '0.05em', fontSize: '0.9rem' }}>
            CONNECTING TO SERVER...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center align-items-center py-5 w-100">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};

export default Loader;
