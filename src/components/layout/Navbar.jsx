import React, { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate, useLocation, NavLink, Link } from 'react-router-dom';
import {
  FiMenu,
  FiX,
  FiSearch,
  FiBell,
  FiHeart,
  FiShoppingCart,
  FiSun,
  FiMoon,
  FiLogOut,
  FiUser,
  FiSliders,
} from 'react-icons/fi';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import { ThemeContext } from '../../context/ThemeContext';
import { ProductContext } from '../../context/ProductContext';
import { toast } from 'react-toastify';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { unreadCount } = useContext(NotificationContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { wishlist } = useContext(ProductContext) || { wishlist: [] };
  const [searchVal, setSearchVal] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const prefix = user?.role === 'admin' ? '/admin' : '';
    if (searchVal.trim()) {
      navigate(`${prefix}/products?search=${encodeURIComponent(searchVal)}`);
    } else {
      navigate(`${prefix}/products`);
    }
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    window.history.replaceState(null, '', '/login');
    navigate('/login', { replace: true });
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Close menu and dropdown on path change
  useEffect(() => {
    setMenuOpen(false);
    setProfileDropdownOpen(false);
  }, [location]);

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.container}>
          {/* Left section: Logo & links */}
          <div className={styles.leftSection}>
            <button className={styles.hamburger} onClick={() => setMenuOpen(true)}>
              <FiMenu />
            </button>
            <h4
              className={styles.logo}
              onClick={() => navigate(user?.role === 'admin' ? '/admin/dashboard' : '/dashboard')}
            >
              Gold<span className={styles.logoAccent}>Nest</span>
            </h4>

            {user && user.role !== 'admin' && (
              <ul className={styles.navLinks}>
                <li>
                  <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                    }
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/products"
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                    }
                  >
                    Products
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/categories"
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                    }
                  >
                    Categories
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/wishlist"
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                    }
                  >
                    Saved
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/orders"
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                    }
                  >
                    My Orders
                  </NavLink>
                </li>
              </ul>
            )}
          </div>

          {/* Center Section: Search box */}
          {user && (
            <div className={styles.centerSection}>
              <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
                <div className={styles.searchWrapper}>
                  <FiSearch className={styles.searchIcon} />
                  <input
                    type="text"
                    className={styles.searchInput}
                    placeholder="Search gold jewelry..."
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                  />
                </div>
              </form>
            </div>
          )}

          {/* Right Section: Actions & User Info */}
          <div className={styles.rightSection}>
            {/* Theme switcher */}
            <button className={styles.actionBtn} onClick={toggleTheme} title="Toggle Theme">
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>

            {user ? (
              <>
                {/* Wishlist */}
                {user.role !== 'admin' && (
                  <button
                    className={styles.actionBtn}
                    onClick={() => navigate('/wishlist')}
                    title="My Wishlist"
                  >
                    <FiHeart />
                    {wishlist.length > 0 && <span className={styles.badge}>{wishlist.length}</span>}
                  </button>
                )}

                {/* Cart Icon (Visual only, as requested) */}
                {user.role !== 'admin' && (
                  <button
                    className={styles.actionBtn}
                    onClick={() => toast.info('Your cart is empty. Place custom order requests directly on any product details page!')}
                    title="Cart"
                  >
                    <FiShoppingCart />
                    <span className={styles.badge}>0</span>
                  </button>
                )}

                {/* Notifications */}
                <button
                  className={styles.actionBtn}
                  onClick={() => navigate(user.role === 'admin' ? '/admin/notifications' : '/notifications')}
                  title="System Notifications"
                >
                  <FiBell />
                  {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
                </button>

                {/* Profile menu */}
                <div className={styles.profileMenuContainer} ref={dropdownRef}>
                  <div
                    className={styles.profileMenu}
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  >
                    <img
                      src={user.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
                      alt="avatar"
                      className={styles.avatar}
                    />
                  </div>

                  {profileDropdownOpen && (
                    <div className={styles.dropdown}>
                      <div className={styles.dropdownHeader}>
                        <p className={styles.dropdownName}>{user.fullName}</p>
                        <span className={styles.dropdownRole}>{user.role === 'admin' ? 'Administrator' : 'Customer'}</span>
                      </div>
                      
                      {user.role === 'admin' && (
                        <button
                          className={styles.dropdownItem}
                          onClick={() => navigate('/admin/dashboard')}
                        >
                          <FiSliders />
                          <span>Admin Console</span>
                        </button>
                      )}

                      <button
                        className={styles.dropdownItem}
                        onClick={() => navigate(user.role === 'admin' ? '/admin/profile' : '/profile')}
                      >
                        <FiUser />
                        <span>My Profile</span>
                      </button>

                      <button
                        className={`${styles.dropdownItem} ${styles.logoutBtn}`}
                        onClick={handleLogout}
                      >
                        <FiLogOut />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link to="/login" className={styles.loginBtn}>
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer menu */}
      <div
        className={`${styles.mobileOverlay} ${menuOpen ? styles.mobileOverlayOpen : ''}`}
        onClick={() => setMenuOpen(false)}
      />
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        <div className={styles.mobileHeader}>
          <h4 className={styles.logo} onClick={() => { navigate('/'); setMenuOpen(false); }}>
            Gold<span className={styles.logoAccent}>Nest</span>
          </h4>
          <button className={styles.actionBtn} onClick={() => setMenuOpen(false)}>
            <FiX size={20} />
          </button>
        </div>

        {user && (
          <form onSubmit={handleSearchSubmit} className={styles.mobileSearchWrapper}>
            <div className={styles.searchWrapper}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search products..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
              />
            </div>
          </form>
        )}

        {user && user.role !== 'admin' && (
          <ul className={styles.mobileLinks}>
            <li>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                Products
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/categories"
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                Categories
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/wishlist"
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                Wishlist
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/orders"
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                My Orders
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                My Profile
              </NavLink>
            </li>
            <li className="pt-3 border-top border-secondary-subtle">
              <button
                className={`${styles.dropdownItem} ${styles.logoutBtn} p-0`}
                onClick={handleLogout}
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </li>
          </ul>
        )}

        {!user && (
          <Link to="/login" className={styles.loginBtn} onClick={() => setMenuOpen(false)}>
            Login
          </Link>
        )}
      </div>
    </>
  );
};

export default Navbar;
