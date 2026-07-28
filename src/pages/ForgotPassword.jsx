import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiMail, FiArrowLeft, FiAlertCircle } from 'react-icons/fi';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [simulatedLink, setSimulatedLink] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter email');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/forgot-password', { email });
      if (res.success) {
        toast.success(res.message);
        if (res.data?.resetLink) {
          setSimulatedLink(res.data.resetLink);
        }
      }
    } catch (error) {
      toast.error(error.message || 'Failed to request reset link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100 px-3"
      style={{
        backgroundColor: 'var(--bg-primary)',
        backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(79, 70, 229, 0.06) 0%, transparent 45%), radial-gradient(circle at 90% 80%, rgba(124, 58, 237, 0.05) 0%, transparent 45%)',
        transition: 'var(--transition-smooth)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="w-100 glass-card p-4 p-sm-5"
        style={{
          maxWidth: '460px',
        }}
      >
        <div className="mb-4">
          <Link to="/login" className="text-secondary text-decoration-none d-flex align-items-center gap-2 mb-3" style={{ fontSize: '0.85rem' }}>
            <FiArrowLeft /> Back to Login
          </Link>
          <h3 className="font-weight-bold" style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
            Reset Password
          </h3>
          <p className="text-secondary mt-1" style={{ fontSize: '0.9rem' }}>
            Enter your email address and we will generate a simulated link to change your password.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
              Email Address
            </label>
            <div className="input-group" style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
              <span className="input-group-text border-0" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                <FiMail size={16} />
              </span>
              <input
                type="email"
                className="form-control border-0"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', boxShadow: 'none' }}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-gradient w-100 py-2.5 mb-3" disabled={loading}>
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
            ) : 'Generate Reset Link'}
          </button>
        </form>

        {simulatedLink && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 mt-4 rounded-3 text-start"
            style={{
              backgroundColor: 'var(--accent-glow)',
              border: '1px solid var(--border-light)'
            }}
          >
            <span className="d-block font-weight-bold mb-1" style={{ fontSize: '0.85rem', color: 'var(--accent)' }}>
              Simulated Inbox Response:
            </span>
            <p className="text-secondary mb-2" style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>
              Click below to proceed to the password reset screen:
            </p>
            <a 
              href={simulatedLink}
              className="text-decoration-none d-block text-truncate"
              style={{ color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600, borderBottom: '1px dashed var(--primary)', width: 'fit-content' }}
            >
              {simulatedLink}
            </a>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
