import React, { useContext } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiGrid,
  FiLayers,
  FiShoppingBag,
  FiHeart,
  FiBell,
  FiUser,
  FiLogOut,
  FiUsers,
  FiSliders,
} from 'react-icons/fi';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import styles from './NewSidebar.module.css';

const NewSidebar = ({ isOpen, toggleSidebar }) => {
  const { logout, user } = useContext(AuthContext);
  const { unreadCount } = useContext(NotificationContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    window.history.replaceState(null, '', '/login');
    navigate('/login', { replace: true });
  };

  const isAdminPath = location.pathname.startsWith('/admin');

  const menuItems =
    user?.role === 'admin' && isAdminPath
      ? [
          { name: 'Dashboard', path: '/admin/dashboard', icon: <FiHome /> },
          { name: 'Categories', path: '/admin/categories', icon: <FiGrid /> },
          { name: 'Products', path: '/admin/products', icon: <FiLayers /> },
          { name: 'Orders', path: '/admin/orders', icon: <FiShoppingBag /> },
          { name: 'Users', path: '/admin/users', icon: <FiUsers /> },
          {
            name: 'Notifications',
            path: '/admin/notifications',
            icon: <FiBell />,
            badge: unreadCount > 0 ? unreadCount : null,
          },
          { name: 'Profile', path: '/admin/profile', icon: <FiUser /> },
          { name: 'Settings', path: '/admin/settings', icon: <FiSliders /> },
        ]
      : [
          { name: 'Home', path: '/dashboard', icon: <FiHome /> },
          { name: 'Categories', path: '/categories', icon: <FiGrid /> },
          { name: 'Products', path: '/products', icon: <FiLayers /> },
          { name: 'Wishlist', path: '/wishlist', icon: <FiHeart /> },
          { name: 'My Orders', path: '/orders', icon: <FiShoppingBag /> },
          {
            name: 'Notifications',
            path: '/notifications',
            icon: <FiBell />,
            badge: unreadCount > 0 ? unreadCount : null,
          },
          { name: 'Profile', path: '/profile', icon: <FiUser /> },
        ];

  return (
    <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
      {/* Brand Logo Section */}
      <div className={styles.brandSection}>
        <h4
          className={styles.logo}
          onClick={() => navigate(user?.role === 'admin' ? '/admin/dashboard' : '/dashboard')}
        >
          Gold<span className={styles.logoAccent}>Nest</span>
        </h4>
      </div>

      {/* Profile quick details block */}
      {user && (
        <div className={styles.userInfo}>
          <img
            src={user.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
            alt="avatar"
            className={styles.avatar}
          />
          <div className={styles.userDetails}>
            <h6 className={styles.userName}>{user.fullName}</h6>
            <span className={styles.userRole}>{user.role}</span>
          </div>
        </div>
      )}

      {/* Navigation Links list */}
      <nav className={styles.navSection}>
        <ul className={styles.navList}>
          {menuItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.activeLink : ''}`
                }
              >
                <div className={styles.navLinkLeft}>
                  <span className={styles.navIcon}>{item.icon}</span>
                  <span>{item.name}</span>
                </div>
                {item.badge !== undefined && item.badge !== null && (
                  <span className={styles.badge}>{item.badge}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout button bottom */}
      <button onClick={handleLogout} className={styles.logoutBtn}>
        <span className={styles.navIcon}><FiLogOut /></span>
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default NewSidebar;
