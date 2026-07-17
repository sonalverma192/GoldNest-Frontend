import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiMenu, FiSearch, FiBell, FiDownloadCloud, FiSun, FiMoon, FiLogOut } from 'react-icons/fi';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import { ThemeContext } from '../../context/ThemeContext';
import { usePWAInstall } from '../../hooks/usePWAInstall';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useContext(AuthContext);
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

  return (
    <nav
      className="navbar navbar-expand px-4 py-3 sticky-top"
      style={{
        backgroundColor: 'var(--navbar-bg)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-light)',
        zIndex: 1000,
        transition: 'var(--transition-smooth)',
      }}
    >
      <div className="container-fluid p-0 d-flex align-items-center justify-content-between">
        {/* Left Section: Mobile Menu and Search */}
        <div className="d-flex align-items-center flex-grow-1 gap-3 me-3" style={{ maxWidth: '450px' }}>
          <button
            className="btn btn-link p-0 d-lg-none border-0"
            onClick={toggleSidebar}
            aria-label="Toggle Navigation Sidebar"
            style={{ color: 'var(--text-primary)' }}
          >
            <FiMenu size={24} />
          </button>

          {/* Real-time search form */}
          <form onSubmit={handleSearchSubmit} className="w-100 position-relative">
            <div className="input-group">
              <span
                className="input-group-text border-0"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--text-secondary)',
                  borderRadius: '10px 0 0 10px',
                }}
              >
                <FiSearch size={18} />
              </span>
              <input
                type="text"
                className="form-control border-0 py-2"
                placeholder="Search products or categories..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9rem',
                  borderRadius: '0 10px 10px 0',
                }}
              />
            </div>
          </form>
        </div>

        {/* Right Section: Actions and Profile info */}
        <div className="d-flex align-items-center gap-3">
          {/* PWA Install Button */}
          {isInstallable && (
            <button
              onClick={installApp}
              className="btn btn-sm d-flex align-items-center gap-2 text-white px-3 py-2 border-0"
              style={{
                background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                boxShadow: '0 4px 12px rgba(6,182,212,0.3)',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 600,
              }}
            >
              <FiDownloadCloud size={16} />
              <span className="d-none d-sm-inline">Install App</span>
            </button>
          )}

          {/* Theme switcher toggle */}
          <button
            className="btn btn-link p-2 border-0"
            onClick={toggleTheme}
            style={{
              borderRadius: '50%',
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              width: '38px',
              height: '38px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition-smooth)',
            }}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <FiSun size={20} className="text-warning animate-spin" />
            ) : (
              <FiMoon size={20} style={{ color: 'var(--primary)' }} />
            )}
          </button>

          {/* Notification Alert Bell */}
          <button
            className="btn btn-link p-2 position-relative border-0"
            onClick={() => navigate(user?.role === 'admin' ? '/admin/notifications' : '/notifications')}
            style={{ borderRadius: '50%', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
          >
            <FiBell size={20} />
            {unreadCount > 0 && (
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-dark"
                style={{ fontSize: '0.65rem' }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {/* User Profile avatar info */}
          {user && (
            <div className="d-flex align-items-center gap-3">
              <div
                className="d-flex align-items-center gap-2 cursor-pointer"
                onClick={() => navigate(user.role === 'admin' ? '/admin/profile' : '/profile')}
              >
                <img
                  src={user.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
                  alt="User Profile"
                  className="rounded-circle d-none d-sm-block"
                  style={{ width: '36px', height: '36px', objectFit: 'cover', border: '2px solid var(--border-light)' }}
                />
                <div className="d-none d-md-block text-start">
                  <span className="d-block" style={{ fontSize: '0.85rem', fontWeight: 600, lineHeight: 1.2, color: 'var(--text-primary)' }}>
                    {user.fullName}
                    <span className="badge rounded bg-primary text-white ms-2" style={{ textTransform: 'uppercase', fontSize: '0.6rem' }}>
                      {user.role}
                    </span>
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                    {user.role === 'admin' ? 'Administrator' : 'User Account'}
                  </span>
                </div>
              </div>

              {/* Logout Button */}
              <button
                className="btn btn-link p-2 border-0 text-danger"
                onClick={() => {
                  logout();
                  window.history.replaceState(null, "", "/login");
                  navigate('/login', { replace: true });
                }}
                title="Logout"
                style={{
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                }}
              >
                <FiLogOut size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
