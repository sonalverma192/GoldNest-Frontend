import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHome, FiArrowLeft, FiAlertTriangle, FiWifiOff, FiLock } from 'react-icons/fi';
import { motion } from 'framer-motion';

const ErrorPage = ({ code = 404, message }) => {
  const navigate = useNavigate();

  const getDetails = () => {
    switch (code) {
      case 401:
        return {
          title: 'Unauthorized Action',
          desc: message || 'You need to be authenticated to access this page.',
          icon: <FiLock size={48} className="text-danger" />,
        };
      case 403:
        return {
          title: 'Access Denied',
          desc: message || 'You do not have the required permissions to view this resource.',
          icon: <FiLock size={48} className="text-danger" />,
        };
      case 'offline':
        return {
          title: 'You Are Offline',
          desc: message || 'Check your internet connection status. Accessible data is served from local cache.',
          icon: <FiWifiOff size={48} className="text-warning" />,
        };
      case 500:
        return {
          title: 'Server Error',
          desc: message || 'A serious server execution failure took place. Please reload.',
          icon: <FiAlertTriangle size={48} className="text-danger" />,
        };
      case 404:
      default:
        return {
          title: 'Page Not Found',
          desc: message || 'The route pathway or resource you are looking for does not exist.',
          icon: <FiAlertTriangle size={48} className="text-warning" />,
        };
    }
  };

  const details = getDetails();

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100 px-3"
      style={{
        backgroundColor: '#090d16',
        backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.15) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(6, 182, 212, 0.12) 0%, transparent 40%)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="glass-card p-4 p-sm-5 text-center w-100"
        style={{ maxWidth: '480px', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div
          className="p-3 mx-auto mb-4 rounded-circle d-flex align-items-center justify-content-center"
          style={{ width: '80px', height: '80px', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
        >
          {details.icon}
        </div>

        <h1 className="text-white font-weight-bold mb-2" style={{ fontSize: '3rem', fontWeight: 900 }}>
          {code}
        </h1>
        <h4 className="text-white font-weight-bold mb-3">{details.title}</h4>
        <p className="text-secondary mb-4" style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
          {details.desc}
        </p>

        {/* Buttons */}
        <div className="d-flex justify-content-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-outline-secondary px-4 py-2 border-0 text-white d-flex align-items-center gap-1.5"
            style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
          >
            <FiArrowLeft size={16} />
            <span>Go Back</span>
          </button>

          <button
            onClick={() => navigate('/')}
            className="btn btn-gradient px-4 py-2 d-flex align-items-center gap-1.5"
          >
            <FiHome size={16} />
            <span>Go Home</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ErrorPage;
