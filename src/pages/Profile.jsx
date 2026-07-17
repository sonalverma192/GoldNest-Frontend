import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiPhone, FiLock, FiCamera, FiCheckCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  // Password change states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      setImagePreview(user.profileImage || '');
    }
  }, [user]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);

    const formData = new FormData();
    formData.append('fullName', fullName);
    formData.append('email', email);
    formData.append('phone', phone);
    if (imageFile) {
      formData.append('avatar', imageFile); // matches multer field name
    }

    const res = await updateProfile(formData);
    setProfileLoading(false);

    if (res.success) {
      toast.success('Profile details updated successfully!');
      setImageFile(null);
    } else {
      toast.error(res.message || 'Failed to update profile details');
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please enter all password details');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters long');
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await api.put('/auth/change-password', {
        currentPassword,
        newPassword
      });
      if (res.success) {
        toast.success('Password updated successfully');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (error) {
      toast.error(error.message || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div>
      {/* Page Title */}
      <div className="mb-4">
        <h2 className="text-white font-weight-bold" style={{ fontWeight: 800 }}>
          Manage Profile
        </h2>
        <p className="text-secondary">Update your contact credentials, security password and profile avatar picture.</p>
      </div>

      <div className="row g-4">
        {/* Profile Card View */}
        <div className="col-12 col-lg-4">
          <div className="glass-card p-4 text-center">
            <div className="position-relative d-inline-block mx-auto mb-4">
              <img
                src={imagePreview || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                alt="Profile Avatar"
                className="rounded-circle border"
                style={{ width: '120px', height: '120px', objectFit: 'cover', borderColor: '#4f46e5' }}
              />
              <button
                className="btn btn-primary btn-sm position-absolute bottom-0 end-0 p-2"
                style={{ borderRadius: '50%', backgroundColor: '#4f46e5', border: 'none' }}
                onClick={() => document.getElementById('avatarUploadInput').click()}
              >
                <FiCamera size={16} />
              </button>
              <input
                id="avatarUploadInput"
                type="file"
                accept="image/*"
                className="d-none"
                onChange={handleImageChange}
              />
            </div>

            <h5 className="text-white font-weight-bold mb-1">{user?.fullName}</h5>
            <span className="text-secondary d-block mb-3" style={{ fontSize: '0.85rem' }}>
              {user?.email}
            </span>
            <span
              className="badge"
              style={{
                backgroundColor: user?.role === 'admin' ? 'rgba(239,68,68,0.15)' : 'rgba(79, 70, 229, 0.15)',
                color: user?.role === 'admin' ? '#ef4444' : '#818cf8',
                fontSize: '0.75rem',
                padding: '0.4em 0.8em',
              }}
            >
              {user?.role?.toUpperCase()} ACCOUNT
            </span>
          </div>
        </div>

        {/* Profile Editing Form */}
        <div className="col-12 col-lg-8 d-flex flex-column gap-4">
          {/* General Details Form */}
          <div className="glass-card p-4">
            <h5 className="text-white mb-4" style={{ fontWeight: 600 }}>
              Edit Account Credentials
            </h5>

            <form onSubmit={handleProfileSubmit}>
              <div className="row g-3 mb-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                    Full Name
                  </label>
                  <div className="input-group">
                    <span
                      className="input-group-text border-0"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8' }}
                    >
                      <FiUser size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-input border-0"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                    Phone Number
                  </label>
                  <div className="input-group">
                    <span
                      className="input-group-text border-0"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8' }}
                    >
                      <FiPhone size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-input border-0"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                  Email Address
                </label>
                <div className="input-group">
                  <span
                    className="input-group-text border-0"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8' }}
                  >
                    <FiMail size={16} />
                  </span>
                  <input
                    type="email"
                    className="form-control form-input border-0"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="d-flex justify-content-end">
                <button
                  type="submit"
                  className="btn btn-gradient d-flex align-items-center gap-2 px-4"
                  disabled={profileLoading}
                >
                  {profileLoading ? (
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                  ) : (
                    <>
                      <FiCheckCircle />
                      <span>Save Profile</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Password Update Form */}
          <div className="glass-card p-4">
            <h5 className="text-white mb-4" style={{ fontWeight: 600 }}>
              Update Security Password
            </h5>

            <form onSubmit={handlePasswordSubmit}>
              <div className="mb-3">
                <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                  Current Password
                </label>
                <div className="input-group">
                  <span
                    className="input-group-text border-0"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8' }}
                  >
                    <FiLock size={16} />
                  </span>
                  <input
                    type="password"
                    className="form-control form-input border-0"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-12 col-sm-6">
                  <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                    New Password
                  </label>
                  <div className="input-group">
                    <span
                      className="input-group-text border-0"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8' }}
                    >
                      <FiLock size={16} />
                    </span>
                    <input
                      type="password"
                      className="form-control form-input border-0"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Min 6 characters"
                      required
                    />
                  </div>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                    Confirm New Password
                  </label>
                  <div className="input-group">
                    <span
                      className="input-group-text border-0"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8' }}
                    >
                      <FiLock size={16} />
                    </span>
                    <input
                      type="password"
                      className="form-control form-input border-0"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-end">
                <button
                  type="submit"
                  className="btn btn-gradient d-flex align-items-center gap-2 px-4"
                  disabled={passwordLoading}
                >
                  {passwordLoading ? (
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                  ) : (
                    <>
                      <FiCheckCircle />
                      <span>Update Password</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
