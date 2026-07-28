import React, { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiCheck } from 'react-icons/fi';

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const { login, user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const formRef = useRef(null);

  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!identifier || !password) {
      toast.error('Please enter email/phone and password');
      return;
    }

    const res = await login(identifier, password);
    if (res.success) {
      toast.success('Logged in successfully!');
      if (rememberMe) {
        localStorage.setItem('remembered_identifier', identifier);
      } else {
        localStorage.removeItem('remembered_identifier');
      }
      
      // Decode user role from local storage or context
      const savedUser = JSON.parse(localStorage.getItem('user'));
      if (savedUser?.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } else {
      toast.error(res.message || 'Invalid credentials');
    }
  };

  useEffect(() => {
    // Reset all form useState values to empty strings on mount
    setIdentifier('');
    setPassword('');
    // Reset DOM form
    formRef.current?.reset();
    
    // Auto fill if remembered
    const saved = localStorage.getItem('remembered_identifier');
    if (saved) {
      setIdentifier(saved);
      setRememberMe(true);
    }
  }, []);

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
          maxWidth: '450px',
        }}
      >
        {/* Title */}
        <div className="text-center mb-4">
          <h2 className="font-weight-bold m-0" style={{ letterSpacing: '0.05em', fontWeight: 800, color: 'var(--text-primary)' }}>
            Gold<span style={{ color: 'var(--primary)' }}>Nest</span>
          </h2>
          <p className="text-secondary mt-2" style={{ fontSize: '0.9rem' }}>
            Welcome back! Please login to manage your account.
          </p>
        </div>

        {/* Form */}
        <form ref={formRef} onSubmit={handleSubmit} autoComplete="off">
          {/* Email or Phone field */}
          <div className="mb-3">
            <label className="form-label text-secondary" style={{ fontSize: '0.85rem', fontWeight: 500 }}>
              Email or Phone Number
            </label>
            <div className="input-group" style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
              <span
                className="input-group-text border-0"
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              >
                <FiMail size={16} />
              </span>
              <input
                type="text"
                name="login_email_random"
                autoComplete="off"
                className="form-control border-0"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="name@example.com or +12345678"
                required
                aria-label="Email or Phone Number"
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', boxShadow: 'none' }}
              />
            </div>
          </div>

          {/* Password field */}
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <label className="form-label text-secondary m-0" style={{ fontSize: '0.85rem', fontWeight: 500 }}>
                Password
              </label>
              <Link to="/forgot-password" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.8rem', fontWeight: 600 }}>
                Forgot Password?
              </Link>
            </div>
            <div className="input-group" style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
              <span
                className="input-group-text border-0"
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              >
                <FiLock size={16} />
              </span>
              <input
                type="password"
                name="login_password_random"
                autoComplete="new-password"
                className="form-control border-0"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                aria-label="Password"
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', boxShadow: 'none' }}
              />
            </div>
          </div>

          {/* Remember Me Checkbox */}
          <div className="mb-4 d-flex align-items-center">
            <label className="d-flex align-items-center cursor-pointer text-secondary" style={{ fontSize: '0.85rem', userSelect: 'none' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{
                  width: '18px',
                  height: '18px',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                  borderRadius: '4px',
                  marginRight: '8px',
                  cursor: 'pointer',
                  accentColor: 'var(--primary)'
                }}
              />
              Remember Me
            </label>
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-gradient w-100 py-2.5 mb-3" disabled={loading}>
            {loading ? (
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Redirect */}
        <div className="text-center mt-3">
          <p className="text-secondary m-0" style={{ fontSize: '0.85rem' }}>
            Don't have an account?{' '}
            <Link to="/register" className="text-decoration-none" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Create one
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
