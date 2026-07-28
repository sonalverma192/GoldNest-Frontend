import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';
import Loader from '../components/common/Loader';
import StatsCards from '../components/dashboard/StatsCards';
import RecentProducts from '../components/dashboard/RecentProducts';
import OrdersTable from '../components/orders/OrdersTable';
import AnalyticsCharts from '../components/dashboard/AnalyticsCharts';
import { FiGrid, FiLayers, FiShoppingBag, FiPlus, FiArrowRight, FiActivity } from 'react-icons/fi';
import styles from './NewDashboardHome.module.css';

const NewDashboardHome = () => {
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
  const [productsList, setProductsList] = useState([]);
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
          const products = productsRes.data || [];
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
            products: products.length,
            orders,
            totalOrders: orderStats.totalOrders,
            pendingOrdersCount: orderStats.pending,
            confirmedOrdersCount: orderStats.confirmed,
            inProgressOrdersCount: orderStats.inProgress,
            completedOrdersCount: orderStats.completed,
            rejectedOrdersCount: orderStats.rejected,
          });
          setProductsList(products);
        }
      } catch (error) {
        console.error('Failed to load dashboard metrics:', error.message);
      } finally {
        if (active && !isBackground) setLoading(false);
      }
    };

    fetchDashboardStats(false);

    // Poll every 5 seconds for live updates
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
    day: 'numeric',
  });

  const getTimelineDotClass = (status) => {
    switch (status) {
      case 'completed':
        return styles.timelineDotCompleted;
      case 'confirmed':
        return styles.timelineDotConfirmed;
      case 'inProgress':
      case 'in-progress':
        return styles.timelineDotInProgress;
      case 'rejected':
        return styles.timelineDotRejected;
      default:
        return styles.timelineDotPending;
    }
  };

  const getStatusLabel = (status) => {
    if (status === 'inProgress' || status === 'in-progress') return 'In Progress';
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const recentFilteredOrders = stats.orders.filter((o) => o.product && o.user).slice(0, 5);

  return (
    <div className={styles.dashboardContainer}>
      {/* Top Banner & Quick Actions Section */}
      <div className={styles.welcomeRow}>
        {/* Welcome Card Hero */}
        <div className={styles.welcomeCard}>
          <div>
            <span className={styles.consoleBadge}>ADMIN EXECUTIVE CONSOLE</span>
            <h2 className={styles.welcomeTitle}>Welcome back, {user?.fullName}!</h2>
            <p className={styles.welcomeDesc}>
              System operations are running normally. Review checkout logs, manage jeweler assets, and monitor fulfillment status progress.
            </p>
          </div>
          <div className={styles.welcomeMeta}>
            <div>
              <span className={styles.metaLabel}>Current Date & Time</span>
              <span className={styles.metaValue}>{currentDate}</span>
            </div>
            <span className={styles.statusBadge}>System Online</span>
          </div>
        </div>

        {/* Quick Shortcuts */}
        <div className={styles.quickActionsCard}>
          <h5 className={styles.cardTitle}>Store Operations</h5>
          <div className={styles.actionsGrid}>
            <button className={styles.actionTile} onClick={() => navigate('/admin/categories')}>
              <FiGrid className={styles.actionTileIcon} />
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Categories</span>
            </button>
            <button className={styles.actionTile} onClick={() => navigate('/admin/products')}>
              <FiLayers className={styles.actionTileIcon} />
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Products</span>
            </button>
            <button className={styles.actionTile} onClick={() => navigate('/admin/orders')}>
              <FiShoppingBag className={styles.actionTileIcon} />
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Orders</span>
            </button>
            <button className={`${styles.actionTile} ${styles.btnGradient}`} onClick={() => navigate('/admin/products?add=true')}>
              <FiPlus className={styles.actionTileIcon} style={{ color: '#fff' }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Add Product</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards Section */}
      <StatsCards stats={stats} isAdmin={isAdmin} onNavigate={(path) => navigate(path)} />

      {/* Analytics Charts Row */}
      <div className={styles.analyticsRow}>
        <div>
          <AnalyticsCharts stats={stats} />
        </div>

        {/* Fulfillment Targets Progress */}
        <div className={styles.operationsCard}>
          <div>
            <h5 className={styles.cardTitle}>Fulfillment Progress</h5>
            <p className={styles.opsDesc}>Dispatched metrics against active sales logs.</p>

            <div className={styles.progressList}>
              {/* Completed */}
              <div>
                <div className={styles.progressLabelRow}>
                  <span style={{ color: 'var(--text-secondary)' }}>Completed</span>
                  <span style={{ color: '#10b981' }}>{stats.completedOrdersCount} orders</span>
                </div>
                <div className={styles.progressBarContainer}>
                  <div
                    className={styles.progressBarFill}
                    style={{
                      backgroundColor: '#10b981',
                      width: `${(stats.completedOrdersCount / (stats.totalOrders || 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Confirmed */}
              <div>
                <div className={styles.progressLabelRow}>
                  <span style={{ color: 'var(--text-secondary)' }}>Confirmed</span>
                  <span style={{ color: '#4f46e5' }}>{stats.confirmedOrdersCount} orders</span>
                </div>
                <div className={styles.progressBarContainer}>
                  <div
                    className={styles.progressBarFill}
                    style={{
                      backgroundColor: '#4f46e5',
                      width: `${(stats.confirmedOrdersCount / (stats.totalOrders || 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* In Progress */}
              <div>
                <div className={styles.progressLabelRow}>
                  <span style={{ color: 'var(--text-secondary)' }}>In Progress</span>
                  <span style={{ color: '#f59e0b' }}>{stats.inProgressOrdersCount} orders</span>
                </div>
                <div className={styles.progressBarContainer}>
                  <div
                    className={styles.progressBarFill}
                    style={{
                      backgroundColor: '#f59e0b',
                      width: `${(stats.inProgressOrdersCount / (stats.totalOrders || 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Pending */}
              <div>
                <div className={styles.progressLabelRow}>
                  <span style={{ color: 'var(--text-secondary)' }}>Pending</span>
                  <span style={{ color: '#64748b' }}>{stats.pendingOrdersCount} orders</span>
                </div>
                <div className={styles.progressBarContainer}>
                  <div
                    className={styles.progressBarFill}
                    style={{
                      backgroundColor: '#64748b',
                      width: `${(stats.pendingOrdersCount / (stats.totalOrders || 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={styles.opsNote}>
            <h6 className={styles.opsNoteTitle}>Fulfillment Target Target</h6>
            <p className={styles.opsNoteText}>Efficiency target calculations run asynchronously.</p>
          </div>
        </div>
      </div>

      {/* Recent Activity Log & Products Row */}
      <div className={styles.welcomeRow}>
        {/* Recent Orders List */}
        <div className={styles.contentCard}>
          <div className={styles.contentHeader}>
            <h5 className={styles.cardTitle} style={{ margin: 0 }}>Recent Activities</h5>
            <button className={styles.viewAllBtn} onClick={() => navigate('/admin/orders')}>
              <span>View All</span>
              <FiArrowRight />
            </button>
          </div>
          <OrdersTable orders={stats.orders} isAdmin={isAdmin} />
        </div>

        {/* Latest Products list */}
        <div className={styles.contentCard}>
          <div className={styles.contentHeader}>
            <h5 className={styles.cardTitle} style={{ margin: 0 }}>Latest Catalog Products</h5>
            <button className={styles.viewAllBtn} onClick={() => navigate('/admin/products')}>
              <span>View All</span>
              <FiArrowRight />
            </button>
          </div>
          <RecentProducts products={productsList} onProductClick={(id) => navigate(`/products/${id}`)} />
        </div>
      </div>

      {/* real vertical activity timeline */}
      <div className={styles.timelineCard}>
        <div className={styles.contentHeader}>
          <div>
            <h5 className={styles.cardTitle} style={{ margin: 0 }}>Live Store Activities Feed</h5>
            <small style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Real-time orders processed by the system.</small>
          </div>
          <button className={styles.viewAllBtn} onClick={() => navigate('/admin/orders')}>
            <span>Manage Orders Log</span>
          </button>
        </div>

        {recentFilteredOrders.length === 0 ? (
          <div className="text-center py-5 text-secondary">
            <FiActivity size={48} className="mb-3 text-muted" />
            <p className="m-0">No live activities found.</p>
          </div>
        ) : (
          <div className={styles.timeline}>
            {recentFilteredOrders.map((order) => {
              const orderNum = order.orderNumber || order._id.slice(-6).toUpperCase();
              const buyer = order.user?.fullName || 'Client';
              const pName = order.product?.name || 'Deleted Product';

              return (
                <div key={order._id} className={styles.timelineItem}>
                  <div className={getTimelineDotClass(order.status)} />
                  <div className={styles.timelineContent}>
                    <div>
                      <h6 className={styles.timelineTitle}>
                        Order #{orderNum} placed by {buyer}
                      </h6>
                      <p className={styles.timelineSubtitle}>
                        Product: {pName} ({order.quantity} qty) • Selection: {order.selectedWeight}g
                      </p>
                    </div>
                    <div className={styles.timelineMeta}>
                      <span className={`${styles.timelineStatus} ${
                        order.status === 'completed'
                          ? 'text-success'
                          : order.status === 'rejected'
                          ? 'text-danger'
                          : 'text-warning'
                      }`}>
                        {getStatusLabel(order.status)}
                      </span>
                      <small className={styles.timelineTime}>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </small>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewDashboardHome;
