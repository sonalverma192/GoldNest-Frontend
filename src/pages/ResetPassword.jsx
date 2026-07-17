import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiLock, FiCheck } from 'react-icons/fi';

const ResetPassword = () => {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      toast.error('Please enter all password details');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post(`/auth/reset-password/${token}`, { password });
      if (res.success) {
        toast.success(res.message);
        navigate('/login');
      }
    } catch (error) {
      toast.error(error.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100 px-3"
      style={{
        backgroundColor: '#090d16',
        backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.15) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(6, 182, 212, 0.12) 0%, transparent 40%)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="w-100 glass-card p-4 p-sm-5"
        style={{
          maxWidth: '460px',
          backgroundColor: 'rgba(15, 23, 42, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div className="mb-4 text-center">
          <h3 className="text-white font-weight-bold" style={{ fontWeight: 800 }}>
            Choose New Password
          </h3>
          <p className="text-secondary mt-1" style={{ fontSize: '0.9rem' }}>
            Set a new secure password for your account.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
              New Password
            </label>
            <div className="input-group">
              <span className="input-group-text border-0" style={{ backgroundColor: 'rgba(255,255,255,0.04)', color: '#94a3b8' }}>
                <FiLock size={16} />
              </span>
              <input
                type="password"
                className="form-control form-input border-0"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
              Confirm Password
            </label>
            <div className="input-group">
              <span className="input-group-text border-0" style={{ backgroundColor: 'rgba(255,255,255,0.04)', color: '#94a3b8' }}>
                <FiLock size={16} />
              </span>
              <input
                type="password"
                className="form-control form-input border-0"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-gradient w-100 py-2.5" disabled={loading}>
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
            ) : 'Reset Password'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ResetPassword;
