import React, { useContext } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome,
  FiGrid,
  FiLayers,
  FiShoppingBag,
  FiHeart,
  FiBell,
  FiUser,
  FiLogOut,
  FiX,
  FiUsers,
  FiDownloadCloud,
  FiSliders,
} from 'react-icons/fi';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { logout, user } = useContext(AuthContext);
  const { unreadCount } = useContext(NotificationContext);
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    window.history.replaceState(null, "", "/login");
    navigate('/login', { replace: true });
  };

  const isAdminPath = location.pathname.startsWith('/admin');

  // Decide menu items layout dynamically based on current path and role rights
  const menuItems =
    user?.role === 'admin' && isAdminPath
      ? [
          { name: 'Dashboard', path: '/admin/dashboard', icon: <FiHome size={20} /> },
          { name: 'Categories', path: '/admin/categories', icon: <FiGrid size={20} /> },
          { name: 'Products', path: '/admin/products', icon: <FiLayers size={20} /> },
          { name: 'Orders', path: '/admin/orders', icon: <FiShoppingBag size={20} /> },
          { name: 'Users', path: '/admin/users', icon: <FiUsers size={20} /> },
          {
            name: 'Notifications',
            path: '/admin/notifications',
            icon: <FiBell size={20} />,
            badge: unreadCount > 0 ? unreadCount : null,
          },
          { name: 'Profile', path: '/admin/profile', icon: <FiUser size={20} /> },
          { name: 'Settings', path: '/admin/settings', icon: <FiSliders size={20} /> },
        ]
      : [
          { name: 'Home', path: '/dashboard', icon: <FiHome size={20} /> },
          { name: 'Categories', path: '/categories', icon: <FiGrid size={20} /> },
          { name: 'Products', path: '/products', icon: <FiLayers size={20} /> },
          { name: 'Wishlist', path: '/wishlist', icon: <FiHeart size={20} /> },
          { name: 'My Orders', path: '/orders', icon: <FiShoppingBag size={20} /> },
          {
            name: 'Notifications',
            path: '/notifications',
            icon: <FiBell size={20} />,
            badge: unreadCount > 0 ? unreadCount : null,
          },
          { name: 'Profile', path: '/profile', icon: <FiUser size={20} /> },
        ];

  const sidebarContent = (
    <div
      className="d-flex flex-column h-100 py-4 px-3"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-light)',
      }}
    >
      {/* Sidebar Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 px-2">
        <h4
          className="m-0 font-weight-bold"
          style={{ letterSpacing: '0.05em', fontWeight: 800, cursor: 'pointer', color: 'var(--text-primary)' }}
          onClick={() => navigate(user?.role === 'admin' ? '/admin/dashboard' : '/dashboard')}
        >
          G<span className="sidebar-text">old</span><span className="sidebar-text" style={{ color: 'var(--primary)' }}>Nest</span>
        </h4>
      </div>

      {/* User Quick Info */}
      {user && (
        <div
          className="user-quick-info d-flex align-items-center p-3 mb-4"
          style={{
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--border-light)',
            borderRadius: '12px',
          }}
        >
          <img
            src={
              user.profileImage ||
              'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'
            }
            alt="User avatar"
            className="rounded-circle me-3"
            style={{ width: '40px', height: '40px', objectFit: 'cover', border: '2px solid var(--border-light)' }}
          />
          <div className="overflow-hidden user-info-text">
            <h6 className="m-0 text-truncate font-weight-bold" style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
              {user.fullName}
            </h6>
            <span
              className="badge mt-1"
              style={{
                fontSize: '0.65rem',
                backgroundColor: user.role === 'admin' ? 'rgba(239, 68, 68, 0.15)' : 'var(--primary-glow)',
                color: user.role === 'admin' ? '#ef4444' : 'var(--primary)',
                border: `1px solid ${user.role === 'admin' ? 'rgba(239, 68, 68, 0.3)' : 'var(--border-light)'}`,
              }}
            >
              {user.role.toUpperCase()}
            </span>
          </div>
        </div>
      )}

      {/* Navigation Links */}
      <div className="flex-grow-1 overflow-y-auto mb-4">
        <ul className="list-unstyled m-0 p-0">
          {menuItems.map((item) => (
            <li key={item.name} className="mb-2">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `d-flex align-items-center justify-content-between p-3 text-decoration-none transition-all nav-link-item ${
                    isActive ? 'text-primary' : 'text-secondary'
                  }`
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? 'var(--primary-glow)' : 'transparent',
                  borderRadius: '12px',
                  border: isActive ? '1px solid var(--border-light)' : '1px solid transparent',
                })}
              >
                <div className="d-flex align-items-center gap-3">
                  {item.icon}
                  <span className="sidebar-text" style={{ fontSize: '0.95rem', fontWeight: 500 }}>{item.name}</span>
                </div>
                {item.badge !== undefined && item.badge !== null && (
                  <span className="badge rounded-pill bg-danger sidebar-badge" style={{ fontSize: '0.7rem' }}>
                    {item.badge}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Logout Action */}
      <button
        onClick={handleLogout}
        className="btn btn-link text-secondary text-decoration-none d-flex align-items-center gap-3 p-3 text-start border-0 w-100 logout-btn-item"
        style={{
          transition: 'var(--transition-smooth)',
          backgroundColor: 'transparent',
          borderRadius: '12px',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = '#ef4444';
          e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--text-secondary)';
          e.currentTarget.style.backgroundColor = 'transparent';
        }}
      >
        <FiLogOut size={20} />
        <span className="sidebar-text" style={{ fontSize: '0.95rem', fontWeight: 500 }}>Logout</span>
      </button>
    </div>
  );

  return (
    <div className="sidebar-panel">
      {sidebarContent}
    </div>
  );
};

export default Sidebar;
