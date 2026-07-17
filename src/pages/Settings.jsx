import React, { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import PageHeader from '../components/common/PageHeader';
import { FiCheckCircle, FiInfo, FiLayers, FiSliders, FiBell, FiLock, FiTerminal } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Settings = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  // Settings State parameters
  const [appName, setAppName] = useState('Premium Ordering System');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Application preferences updated successfully');
    }, 600);
  };

  const handleClearCache = () => {
    if (window.confirm('Clear all offline cached assets? This will require a reload.')) {
      if ('serviceWorker' in navigator) {
        caches.keys().then((names) => {
          for (let name of names) caches.delete(name);
        });
        toast.success('PWA cache cleared successfully');
        setTimeout(() => window.location.reload(), 1000);
      }
    }
  };

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        title="Settings & System Preferences"
        description="Configure theme settings, email alerts, offline caches, and customization triggers."
      />

      <div className="row g-4 mt-2">
        {/* Left Side: General preferences */}
        <div className="col-12 col-lg-8">
          <form onSubmit={handleSaveSettings} className="d-flex flex-column gap-4">
            {/* General System preferences */}
            <div className="glass-card p-4">
              <h5 className="text-white mb-4 d-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
                <FiSliders className="text-primary" /> Application Customization
              </h5>

              <div className="mb-3">
                <label className="form-label text-secondary" style={{ fontSize: '0.85rem' }}>
                  Platform Name Title
                </label>
                <input
                  type="text"
                  className="form-control form-input border-0"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Notification alert preferences */}
            <div className="glass-card p-4">
              <h5 className="text-white mb-4 d-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
                <FiBell className="text-primary" /> Alerts & Push Notifications
              </h5>

              <div className="form-check form-switch mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="emailAlertsCheck"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                />
                <label className="form-check-label text-white ms-2" htmlFor="emailAlertsCheck" style={{ fontSize: '0.88rem' }}>
                  Email Notifications (Daily Transaction Digests)
                </label>
                <small className="text-secondary d-block mt-0.5" style={{ fontSize: '0.78rem' }}>
                  Receive automated tracking receipts on status transitions.
                </small>
              </div>

              <div className="form-check form-switch mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="pushAlertsCheck"
                  checked={pushAlerts}
                  onChange={(e) => setPushAlerts(e.target.checked)}
                />
                <label className="form-check-label text-white ms-2" htmlFor="pushAlertsCheck" style={{ fontSize: '0.88rem' }}>
                  Push Alerts (Simulated Real-time Bell Ringing)
                </label>
                <small className="text-secondary d-block mt-0.5" style={{ fontSize: '0.78rem' }}>
                  Display floating alerts instantly when orders are updated.
                </small>
              </div>
            </div>

            <div className="d-flex justify-content-end">
              <button
                type="submit"
                disabled={loading}
                className="btn btn-gradient d-flex align-items-center gap-2 px-5"
              >
                {loading ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                ) : (
                  <>
                    <FiCheckCircle />
                    <span>Save Preferences</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Theme & PWA */}
        <div className="col-12 col-lg-4 d-flex flex-column gap-4">
          {/* Theme custom settings */}
          <div className="glass-card p-4">
            <h5 className="text-white mb-4 d-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
              <FiSliders className="text-primary" /> Display Settings
            </h5>

            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-white d-block" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                  Dark Blue Theme Mode
                </span>
                <small className="text-secondary" style={{ fontSize: '0.78rem' }}>
                  Current Theme: {theme.toUpperCase()}
                </small>
              </div>
              <button
                onClick={toggleTheme}
                className="btn btn-outline-secondary btn-sm px-3 py-1.5 text-white border-0"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                Toggle Mode
              </button>
            </div>
          </div>

          {/* PWA Settings */}
          <div className="glass-card p-4">
            <h5 className="text-white mb-4 d-flex align-items-center gap-2" style={{ fontWeight: 700 }}>
              <FiTerminal className="text-primary" /> Offline PWA Settings
            </h5>

            <div className="p-3 rounded mb-4" style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <small className="text-secondary d-block" style={{ fontSize: '0.8rem' }}>
                Offline Cache Status: <strong>ENABLED</strong>
              </small>
              <small className="text-secondary d-block mt-1" style={{ fontSize: '0.8rem' }}>
                Storage size: <strong>~2.4 MB</strong>
              </small>
            </div>

            <button
              onClick={handleClearCache}
              className="btn btn-outline-danger w-100 py-2.5 border-0 text-white"
              style={{ backgroundColor: 'rgba(239,68,68,0.05)', fontSize: '0.85rem' }}
            >
              Clear Offline Assets Cache
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
