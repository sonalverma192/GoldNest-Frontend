import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiMenu, FiSearch, FiBell, FiDownloadCloud, FiSun, FiMoon } from 'react-icons/fi';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import { ThemeContext } from '../../context/ThemeContext';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import styles from './NewTopbar.module.css';

const NewTopbar = ({ toggleSidebar }) => {
  const { user } = useContext(AuthContext);
  const { unreadCount } = useContext(NotificationContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { isInstallable, installApp } = usePWAInstall();
  const [searchVal, setSearchVal] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const prefix = user?.role === 'admin' ? '/admin' : '';
    if (searchVal.trim()) {
      navigate(`${prefix}/products?search=${encodeURIComponent(searchVal)}`);
    } else {
      navigate(`${prefix}/products`);
    }
  };

  // Compute dynamic breadcrumbs & titles
  const getHeaderInfo = () => {
    const path = location.pathname;
    if (path.startsWith('/admin/dashboard')) {
      return { breadcrumb: 'Admin', title: 'System Overview' };
    } else if (path.startsWith('/admin/categories')) {
      return { breadcrumb: 'Admin / Collections', title: 'Manage Categories' };
    } else if (path.startsWith('/admin/products')) {
      return { breadcrumb: 'Admin / Catalog', title: 'Product Inventory' };
    } else if (path.startsWith('/admin/orders')) {
      return { breadcrumb: 'Admin / Sales', title: 'Order Fulfillment' };
    } else if (path.startsWith('/admin/users')) {
      return { breadcrumb: 'Admin / Security', title: 'User Accounts' };
    } else if (path.startsWith('/admin/notifications')) {
      return { breadcrumb: 'Admin / Inbox', title: 'Notifications Feed' };
    } else if (path.startsWith('/admin/profile')) {
      return { breadcrumb: 'Admin / Settings', title: 'My Profile' };
    } else if (path.startsWith('/admin/settings')) {
      return { breadcrumb: 'Admin / Setup', title: 'System Settings' };
    } else if (path.startsWith('/dashboard')) {
      return { breadcrumb: 'Customer', title: 'Shopping Overview' };
    } else if (path.startsWith('/categories')) {
      return { breadcrumb: 'Customer / Catalog', title: 'Browse Categories' };
    } else if (path.startsWith('/products')) {
      return { breadcrumb: 'Customer / Catalog', title: 'Browse Products' };
    } else if (path.startsWith('/wishlist')) {
      return { breadcrumb: 'Customer / Saved', title: 'My Wishlist' };
    } else if (path.startsWith('/orders')) {
      return { breadcrumb: 'Customer / Activity', title: 'My Orders History' };
    } else if (path.startsWith('/notifications')) {
      return { breadcrumb: 'Customer / Inbox', title: 'System Alerts' };
    } else if (path.startsWith('/profile')) {
      return { breadcrumb: 'Customer / Settings', title: 'My Account' };
    }
    return { breadcrumb: 'GoldNest', title: 'Console' };
  };

  const { breadcrumb, title } = getHeaderInfo();

  return (
    <header className={styles.topbar}>
      <div className="d-flex align-items-center gap-2">
        {/* Mobile menu trigger */}
        <button className={styles.menuTrigger} onClick={toggleSidebar}>
          <FiMenu />
        </button>

        {/* Dynamic Breadcrumbs Area */}
        <div className={styles.titleArea}>
          <span className={styles.breadcrumb}>{breadcrumb}</span>
          <h2 className={styles.pageTitle}>{title}</h2>
        </div>
      </div>

      {/* Center Search Input Box */}
      <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
        <div className={styles.searchInputWrapper}>
          <FiSearch className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search gold jewelry products..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
          />
        </div>
      </form>

      {/* Right Action Icons & Avatar */}
      <div className={styles.rightActions}>
        {/* PWA download installer action */}
        {isInstallable && (
          <button className={styles.installBtn} onClick={installApp}>
            <FiDownloadCloud />
            <span className="d-none d-sm-inline">Install App</span>
          </button>
        )}

        {/* Theme mode switcher */}
        <button className={styles.actionBtn} onClick={toggleTheme} title="Toggle Theme Mode">
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>

        {/* Alerts Inbox Bell */}
        <button
          className={styles.actionBtn}
          onClick={() => navigate(user?.role === 'admin' ? '/admin/notifications' : '/notifications')}
          title="System Alerts"
        >
          <FiBell />
          {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
        </button>

        {/* Profile Avatar click shortcut link */}
        {user && (
          <div
            className={styles.profileInfo}
            onClick={() => navigate(user.role === 'admin' ? '/admin/profile' : '/profile')}
            title="Go to Account"
          >
            <img
              src={user.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
              alt="avatar"
              className={styles.topbarAvatar}
            />
          </div>
        )}
      </div>
    </header>
  );
};

export default NewTopbar;
