import React, { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiPhone, FiLock } from 'react-icons/fi';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('user');
  const { register, user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const formRef = useRef(null);

  useEffect(() => {
    // Reset all form useState values to empty strings on mount
    setFullName('');
    setEmail('');
    setPhone('');
    setPassword('');
    setConfirmPassword('');
    // Reset DOM form
    formRef.current?.reset();
  }, []);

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

    if (!fullName || !email || !phone || !password || !confirmPassword) {
      toast.error('All fields are required');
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

    // Phone validation (simple regex check for 8-15 digits)
    const phoneRegex = /^\+?[0-9\s\-]{8,15}$/;
    if (!phoneRegex.test(phone)) {
      toast.error('Please enter a valid phone number');
      return;
    }

    const res = await register(fullName, email, phone, password, role);
    if (res.success) {
      toast.success('Registration successful! Welcome.');
      // Check stored user role to route dynamically
      const savedUser = JSON.parse(localStorage.getItem('user'));
      if (savedUser?.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } else {
      toast.error(res.message || 'Registration failed');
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
          maxWidth: '480px',
        }}
      >
        <div className="text-center mb-4">
          <h2 className="font-weight-bold m-0" style={{ letterSpacing: '0.05em', fontWeight: 800, color: 'var(--text-primary)' }}>
            CREATE <span style={{ color: 'var(--primary)' }}>ACCOUNT</span>
          </h2>
          <p className="text-secondary mt-2" style={{ fontSize: '0.9rem' }}>
            Register to join and start placing orders.
          </p>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} autoComplete="off">
          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label text-secondary" style={{ fontSize: '0.85rem', fontWeight: 500 }}>
              Full Name
            </label>
            <div className="input-group" style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
              <span
                className="input-group-text border-0"
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              >
                <FiUser size={16} />
              </span>
              <input
                type="text"
                name="register_name_random"
                autoComplete="off"
                className="form-control border-0"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                required
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', boxShadow: 'none' }}
              />
            </div>
          </div>

          {/* Email Address */}
          <div className="mb-3">
            <label className="form-label text-secondary" style={{ fontSize: '0.85rem', fontWeight: 500 }}>
              Email Address
            </label>
            <div className="input-group" style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
              <span
                className="input-group-text border-0"
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              >
                <FiMail size={16} />
              </span>
              <input
                type="email"
                name="register_email_random"
                autoComplete="off"
                className="form-control border-0"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                required
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', boxShadow: 'none' }}
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="mb-3">
            <label className="form-label text-secondary" style={{ fontSize: '0.85rem', fontWeight: 500 }}>
              Phone Number
            </label>
            <div className="input-group" style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
              <span
                className="input-group-text border-0"
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              >
                <FiPhone size={16} />
              </span>
              <input
                type="text"
                name="register_phone_random"
                autoComplete="off"
                className="form-control border-0"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 555-555-5555"
                required
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', boxShadow: 'none' }}
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label text-secondary" style={{ fontSize: '0.85rem', fontWeight: 500 }}>
              Password
            </label>
            <div className="input-group" style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
              <span
                className="input-group-text border-0"
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              >
                <FiLock size={16} />
              </span>
              <input
                type="password"
                name="register_password_random"
                autoComplete="new-password"
                className="form-control border-0"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                required
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', boxShadow: 'none' }}
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="form-label text-secondary" style={{ fontSize: '0.85rem', fontWeight: 500 }}>
              Confirm Password
            </label>
            <div className="input-group" style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
              <span
                className="input-group-text border-0"
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              >
                <FiLock size={16} />
              </span>
              <input
                type="password"
                name="register_confirm_password_random"
                autoComplete="new-password"
                className="form-control border-0"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                required
                style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', boxShadow: 'none' }}
              />
            </div>
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-gradient w-100 py-2.5 mb-3" disabled={loading}>
            {loading ? (
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
            ) : (
              'Sign Up'
            )}
          </button>
        </form>

        <div className="text-center mt-3">
          <p className="text-secondary m-0" style={{ fontSize: '0.85rem' }}>
            Already have an account?{' '}
            <Link to="/login" className="text-decoration-none" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
