import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';
import Loader from '../components/common/Loader';
import DashboardCard from '../components/common/DashboardCard';
import PageHeader from '../components/common/PageHeader';
import AnalyticsCharts from '../components/dashboard/AnalyticsCharts';
import { motion } from 'framer-motion';
import { 
  FiGrid, FiShoppingBag, FiLayers, FiArrowRight, 
  FiCheckCircle, FiClock, FiAlertTriangle, FiPlus 
} from 'react-icons/fi';

const DashboardHome = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    categories: 0,
    products: 0,
    orders: [],
    totalOrders: 0,
    pendingOrdersCount: 0,
    confirmedOrdersCount: 0,
    inProgressOrdersCount: 0,
    completedOrdersCount: 0,
    rejectedOrdersCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const fetchDashboardStats = async (isBackground = false) => {
      try {
        if (!isBackground) setLoading(true);
        const [categoriesRes, productsRes, ordersRes, statsRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products'),
          api.get('/orders'),
          api.get('/orders/stats'),
        ]);

        if (active && categoriesRes.success && productsRes.success && ordersRes.success && statsRes.success) {
          const orders = ordersRes.data || [];
          const orderStats = statsRes.data || {
            totalOrders: 0,
            pending: 0,
            confirmed: 0,
            inProgress: 0,
            completed: 0,
            rejected: 0,
          };
          setStats({
            categories: (categoriesRes.data || []).length,
            products: (productsRes.data || []).length,
            orders,
            totalOrders: orderStats.totalOrders,
            pendingOrdersCount: orderStats.pending,
            confirmedOrdersCount: orderStats.confirmed,
            inProgressOrdersCount: orderStats.inProgress,
            completedOrdersCount: orderStats.completed,
            rejectedOrdersCount: orderStats.rejected,
          });
        }
      } catch (error) {
        console.error('Failed to load dashboard metrics:', error.message);
      } finally {
        if (active && !isBackground) setLoading(false);
      }
    };

    fetchDashboardStats(false);

    // Poll every 5 seconds for live updates without page refresh
    const intervalId = setInterval(() => {
      fetchDashboardStats(true);
    }, 5000);

    return () => {
      active = false;
      clearInterval(intervalId);
    };
  }, []);

  if (loading) {
    return <Loader skeleton count={3} />;
  }

  const isAdmin = user?.role === 'admin';
  const currentDate = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div>
      {/* Page Header */}
      <PageHeader 
        title="Dashboard" 
        description="A trusted place where beautiful gold jewellery is collected and available."
      />

      {/* Welcome Card Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 p-sm-5 mb-5 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-4"
        style={{
          background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(124, 58, 237, 0.05) 100%)',
          borderColor: 'var(--border-light)'
        }}
      >
        <div>
          <span 
            className="badge mb-2.5" 
            style={{ 
              backgroundColor: isAdmin ? 'rgba(239, 68, 68, 0.15)' : 'var(--primary-glow)',
              color: isAdmin ? '#ef4444' : 'var(--primary)',
              letterSpacing: '0.05em'
            }}
          >
            {isAdmin ? 'ADMINISTRATOR PRIVILEGES' : 'CUSTOMER PROFILE'}
          </span>
          <h2 className="font-weight-bold m-0" style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
            Welcome back, {user?.fullName}!
          </h2>
          <p className="text-secondary mt-1 mb-0" style={{ fontSize: '0.9rem' }}>
            {isAdmin 
              ? 'Configure items, accept pending checkout baskets, and manage categories.'
              : 'Add products to your wishlist, track current deliveries, and place orders.'}
          </p>
        </div>
        <div className="text-md-end">
          <small className="text-muted d-block" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>
            CURRENT DATE & SESSION
          </small>
          <span className="font-weight-bold d-block mt-1" style={{ fontSize: '1rem', color: 'var(--accent)' }}>
            {currentDate}
          </span>
        </div>
      </motion.div>

      {/* Reusable Statistics Cards Grid */}
      <div className="row g-4 mb-5">
        {isAdmin && (
          <>
            <div className="col-12 col-sm-6 col-lg-3">
              <DashboardCard 
                title="Total Categories"
                value={stats.categories}
                icon={<FiGrid size={22} />}
                onClick={() => navigate('/admin/categories')}
                description="Click to manage category items"
              />
            </div>
            <div className="col-12 col-sm-6 col-lg-3">
              <DashboardCard 
                title="Active Products"
                value={stats.products}
                icon={<FiLayers size={22} />}
                onClick={() => navigate('/admin/products')}
                description="Click to manage catalog list"
              />
            </div>
          </>
        )}

        <div className="col-12 col-sm-6 col-lg-3">
          <DashboardCard 
            title={isAdmin ? "Total Orders Received" : "My Placed Orders"}
            value={stats.orders.filter(order => order.product && order.user).length}
            icon={<FiShoppingBag size={22} />}
            onClick={() => navigate(isAdmin ? '/admin/orders' : '/orders')}
            description="Fulfillment track records history"
          />
        </div>

        <div className="col-12 col-sm-6 col-lg-3">
          <DashboardCard 
            title="Pending Shipments"
            value={stats.pendingOrdersCount}
            icon={<FiClock size={22} />}
            onClick={() => navigate(isAdmin ? '/admin/orders?status=pending' : '/orders')}
            description="Awaiting administrator verification"
          />
        </div>
      </div>

      {/* Analytics Charts (Admin only) */}
      {isAdmin && <AnalyticsCharts stats={stats} />}

      {/* Layout Content Grid */}
      <div className="row g-4">
        {/* Recent Activity List */}
        <div className="col-12 col-lg-8">
          <div className="glass-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="m-0 font-weight-bold" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                Recent Activities
              </h5>
              <button
                className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-1"
                style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}
                onClick={() => navigate(isAdmin ? '/admin/orders' : '/orders')}
              >
                View All <FiArrowRight size={16} />
              </button>
            </div>

            {stats.orders.filter(order => order.product && order.user).length === 0 ? (
              <div className="text-center py-5 text-secondary">
                <FiShoppingBag size={48} className="mb-3 text-muted" />
                <p className="m-0">No recent orders found.</p>
              </div>
            ) : (
              <div className="premium-table-container">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Quantity</th>
                      <th>{isAdmin ? 'User' : 'Weight'}</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.orders
                      .filter(order => order.product && order.user)
                      .slice(0, 5)
                      .map((order) => (
                        <tr key={order._id}>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img
                                src={order.product?.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=80&q=80'}
                                alt={order.product?.name}
                                className="rounded"
                                style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                              />
                              <span className="font-weight-bold text-truncate" style={{ maxWidth: '140px' }}>
                                {order.product?.name}
                              </span>
                            </div>
                          </td>
                          <td>{order.quantity}</td>
                          <td>{isAdmin ? order.user?.fullName : `${order.selectedWeight}g`}</td>
                          <td>
                            <span className={`status-badge ${order.status === 'inProgress' ? 'in-progress' : order.status.toLowerCase()}`}>
                              {order.status === 'inProgress' ? 'In Progress' : order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </td>
                          <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Shortcuts Panel */}
        <div className="col-12 col-lg-4">
          <div className="glass-card p-4 h-100">
            <h5 className="mb-4 font-weight-bold" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
              System Shortcuts
            </h5>
            <div className="d-flex flex-column gap-3">
              <button
                className="btn btn-gradient text-start p-3 w-100 d-flex align-items-center justify-content-between"
                onClick={() => navigate(isAdmin ? '/admin/categories' : '/categories')}
              >
                <div>
                  <h6 className="m-0 text-white" style={{ fontWeight: 600 }}>Explore Categories</h6>
                  <small style={{ opacity: 0.8 }}>Browse catalog of products</small>
                </div>
                <FiArrowRight size={18} />
              </button>

              {isAdmin ? (
                <button
                  className="btn btn-gradient-accent text-start p-3 w-100 d-flex align-items-center justify-content-between"
                  onClick={() => navigate('/admin/orders')}
                >
                  <div>
                    <h6 className="m-0 text-white" style={{ fontWeight: 600 }}>Fulfillment center</h6>
                    <small style={{ opacity: 0.8 }}>Validate pending customer orders</small>
                  </div>
                  <FiArrowRight size={18} />
                </button>
              ) : (
                <button
                  className="btn btn-gradient-accent text-start p-3 w-100 d-flex align-items-center justify-content-between"
                  onClick={() => navigate('/wishlist')}
                >
                  <div>
                    <h6 className="m-0 text-white" style={{ fontWeight: 600 }}>My Wishlist</h6>
                    <small style={{ opacity: 0.8 }}>Items saved for subsequent checkout</small>
                  </div>
                  <FiArrowRight size={18} />
                </button>
              )}

              <div
                className="p-3 rounded-3"
                style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-light)' }}
              >
                <h6 className="mb-2" style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  Fulfillment Status Flow
                </h6>
                <p className="m-0 text-secondary" style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
                  {isAdmin
                    ? 'Verify items payload weights. Mark orders as Confirmed to schedule shipments. Once shipped, mark status as Completed.'
                    : 'Once you checkout, status will be set to Pending. When approved, it becomes Confirmed. On shipment delivery, it will show Completed.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
