import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Footer from './Footer';
import { useOffline } from '../../hooks/useOffline';
import { FiWifiOff } from 'react-icons/fi';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isOffline = useOffline();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation Panel */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main content right panel */}
      <div className="main-content">
        {/* Top Navbar */}
        <Navbar toggleSidebar={toggleSidebar} />

        {/* Network offline status banner */}
        {isOffline && (
          <div
            className="d-flex align-items-center justify-content-center gap-2 px-4 py-2 text-center text-white"
            style={{
              backgroundColor: '#ef4444',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              boxShadow: '0 4px 12px rgba(239,68,68,0.2)',
              zIndex: 999,
            }}
          >
            <FiWifiOff size={16} />
            <span>YOU ARE CURRENTLY OFFLINE. ACCESSIBLE DATA IS SERVED FROM OFFLINE CACHE.</span>
          </div>
        )}

        {/* Main nested route page */}
        <main className="content-area d-flex flex-column" style={{ minHeight: 'calc(100vh - 73px)' }}>
          <div className="flex-grow-1">
            {children}
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default Layout;
