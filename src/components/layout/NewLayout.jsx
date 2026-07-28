import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NewSidebar from './NewSidebar';
import NewTopbar from './NewTopbar';
import Navbar from './Navbar';
import Footer from './Footer';
import styles from './NewLayout.module.css';

const NewLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  // Close sidebar on navigation (mostly for mobile screens)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (isAdminPath) {
    return (
      <div className={styles.layoutWrapper}>
        {/* Sidebar Layout */}
        <NewSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

        {/* Mobile Drawer Overlay Backdrop */}
        <div
          className={`${styles.sidebarOverlay} ${sidebarOpen ? styles.active : ''}`}
          onClick={() => setSidebarOpen(false)}
        />

        {/* Main Page Layout Container */}
        <div className={styles.mainContent}>
          {/* Topbar Layout */}
          <NewTopbar toggleSidebar={toggleSidebar} />

          {/* Content Body Layout */}
          <main className={styles.contentBody}>
            {children}
          </main>
        </div>
      </div>
    );
  }

  // Customer Layout
  return (
    <div className={styles.customerLayoutWrapper}>
      <Navbar />
      <main className={styles.customerContentBody}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default NewLayout;
