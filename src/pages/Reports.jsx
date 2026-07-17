import React, { useState } from 'react';
import { reportService } from '../services/reportService';
import PageHeader from '../components/common/PageHeader';
import { FiDownload, FiFileText, FiShoppingBag, FiLayers, FiUsers, FiGrid } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Reports = () => {
  const [downloadingType, setDownloadingType] = useState('');

  const handleDownload = async (type) => {
    try {
      setDownloadingType(type);
      toast.info(`Preparing ${type} CSV report download...`);
      await reportService.exportCSV(type);
      toast.success(`${type.toUpperCase()} report downloaded successfully`);
    } catch (error) {
      toast.error('Failed to export CSV: ' + (error.message || 'Server error'));
    } finally {
      setDownloadingType('');
    }
  };

  const reportCards = [
    {
      type: 'orders',
      title: 'Orders Report',
      desc: 'Includes order numbers, products, quantity weights, calculations totals, recipient phones and delivery addresses.',
      icon: <FiShoppingBag size={24} className="text-primary" />,
    },
    {
      type: 'products',
      title: 'Products List',
      desc: 'Includes product codes, category assignments, price ranges limits, stock sizes, and active availability flags.',
      icon: <FiLayers size={24} className="text-success" />,
    },
    {
      type: 'categories',
      title: 'Categories Catalog',
      desc: 'Includes all customized category groupings, mapping slug values, and status parameters.',
      icon: <FiGrid size={24} className="text-warning" />,
    },
    {
      type: 'users',
      title: 'Users Accounts',
      desc: 'Includes client registration names, contact phones, role rights configurations, and email directories.',
      icon: <FiUsers size={24} className="text-info" />,
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        title="Exports & Reports Center"
        description="Download CSV spreadsheet reports tracking database transaction logs."
      />

      <div className="row g-4 mt-2">
        {reportCards.map((card) => (
          <div key={card.type} className="col-12 col-sm-6">
            <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div
                    className="p-3 rounded-3"
                    style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    {card.icon}
                  </div>
                  <h5 className="text-white font-weight-bold m-0" style={{ fontWeight: 700 }}>
                    {card.title}
                  </h5>
                </div>
                <p className="text-secondary mb-4" style={{ fontSize: '0.88rem', lineHeight: 1.5 }}>
                  {card.desc}
                </p>
              </div>

              <button
                disabled={!!downloadingType}
                onClick={() => handleDownload(card.type)}
                className="btn btn-gradient d-flex align-items-center justify-content-center gap-2 py-2.5 w-100"
              >
                {downloadingType === card.type ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                ) : (
                  <>
                    <FiDownload size={16} />
                    <span>Download CSV (Excel format)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
