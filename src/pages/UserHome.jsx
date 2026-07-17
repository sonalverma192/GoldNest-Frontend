import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ProductContext } from '../context/ProductContext';
import { OrderContext } from '../context/OrderContext';
import { NotificationContext } from '../context/NotificationContext';
import { api } from '../services/api';
import OrderStatusBadge from '../components/orders/OrderStatusBadge';
import { FiShoppingBag, FiHeart, FiBell, FiLayers, FiGrid, FiArrowRight, FiSmile, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';

const UserHome = () => {
  const { user } = useContext(AuthContext);
  const { products, toggleWishlist, wishlist } = useContext(ProductContext);
  const { myOrders, fetchMyOrders } = useContext(OrderContext);
  const { notifications, unreadCount } = useContext(NotificationContext);

  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      setCategoriesLoading(true);
      try {
        const res = await api.get('/categories?limit=4');
        if (res.success) {
          setCategories(res.data || []);
        }

        const allRes = await api.get('/categories?limit=100');
        if (allRes.success) {
          setAllCategories(allRes.data || []);
        }
      } catch (error) {
        console.error('Failed to load home categories:', error.message);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
    fetchMyOrders();
  }, []);

  const handleOrderNow = (productId) => {
    navigate(`/products/${productId}/order`);
  };

  // Filter 4 featured or available products to recommend
  const recommendedProducts = products
    .filter((p) => p.isAvailable && p.isActive)
    .slice(0, 4);

  // Filter latest orders (last 3 items)
  const recentOrders = myOrders.filter(order => order.product && order.user).slice(0, 3);

  // Filter latest notifications (last 3 items)
  const recentNotifications = notifications.slice(0, 3);

  return (
    <div className="d-flex flex-column gap-5">
      {/* 1. Welcome Card Hero */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 p-sm-5 text-white d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-4"
        style={{
          background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.15) 0%, rgba(6, 182, 212, 0.1) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.25)',
        }}
      >
        <div>
          <span
            className="badge rounded-pill mb-3"
            style={{ backgroundColor: 'rgba(99,102,241,0.15)', color: '#a5b4fc', fontSize: '0.85rem' }}
          >
            WELCOME BACK
          </span>
          <h1 className="display-5 font-weight-bold mb-2" style={{ fontWeight: 800 }}>
            Hello, {user?.fullName || 'Valued Shopper'}!
          </h1>
          <p className="text-secondary m-0" style={{ maxWidth: '500px', fontSize: '0.98rem', lineHeight: 1.5 }}>
            Configure your order requests, track live shipping status milestones, and browse our premium catalog of custom products.
          </p>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="btn btn-gradient px-4 py-3 d-flex align-items-center gap-2 font-weight-bold align-self-start align-self-md-auto"
        >
          <FiShoppingBag />
          <span>Browse Products Catalog</span>
        </button>
      </motion.div>

      {/* 2. Main content split grids */}
      <div className="row g-4">
        {/* Left column: Recent Orders & Latest updates */}
        <div className="col-12 col-lg-8 d-flex flex-column gap-4">
          {/* Recent Orders card */}
          <div className="recent-orders-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="font-weight-bold m-0" style={{ fontWeight: 700 }}>
                Recent Orders Status
              </h5>
              <button
                onClick={() => navigate('/orders')}
                className="btn btn-link text-decoration-none p-0 text-primary font-weight-bold d-flex align-items-center gap-1"
                style={{ fontSize: '0.85rem' }}
              >
                <span>View All Orders</span> <FiArrowRight size={14} />
              </button>
            </div>

            {recentOrders.length === 0 ? (
              <div className="text-center py-4 text-secondary">
                <FiShoppingBag size={32} className="mb-2 text-muted" />
                <p className="m-0" style={{ fontSize: '0.88rem' }}>No recent orders found.</p>
              </div>
            ) : (
              <div className="recent-orders-table-container">
                <table className="recent-orders-table align-middle">
                  <thead>
                    <tr>
                      <th style={{ minWidth: '120px' }}>Order ID</th>
                      <th style={{ minWidth: '60px' }}>Image</th>
                      <th style={{ minWidth: '150px' }}>Product Name</th>
                      <th style={{ minWidth: '120px' }}>Category</th>
                      <th style={{ minWidth: '120px' }}>Selected Weight</th>
                      <th style={{ minWidth: '80px' }}>Quantity</th>
                      <th style={{ minWidth: '100px' }}>Total Price</th>
                      <th style={{ minWidth: '120px' }}>Current Status</th>
                      <th style={{ minWidth: '120px' }}>Order Date</th>
                      <th className="text-end" style={{ minWidth: '100px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => {
                      const categoryObj = allCategories.find((cat) => cat._id === order.categoryId);
                      const categoryName = categoryObj ? categoryObj.name : 'N/A';

                      return (
                        <tr key={order._id}>
                          <td className="font-monospace font-weight-medium">
                            #{order.orderNumber}
                          </td>
                          <td>
                            <div className="recent-order-product-img-wrapper">
                              <img
                                src={order.productImage}
                                alt={order.productName}
                                className="recent-order-product-img"
                              />
                            </div>
                          </td>
                          <td>
                            <span className="font-weight-bold text-truncate d-inline-block" style={{ maxWidth: '140px' }}>
                              {order.productName}
                            </span>
                          </td>
                          <td>{categoryName}</td>
                          <td>{order.selectedWeight} {order.weightUnit || 'Gram'}</td>
                          <td>{order.quantity}</td>
                          <td className="font-weight-bold">${order.calculatedPrice?.toFixed(2)}</td>
                          <td>
                            <OrderStatusBadge status={order.status} />
                          </td>
                          <td style={{ fontSize: '0.8rem' }}>
                            {new Date(order.createdAt).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </td>
                          <td className="text-end">
                            <button
                              onClick={() => navigate(`/orders/${order._id}`)}
                              className="btn-track-premium"
                            >
                              <span>Track</span>
                              <FiArrowRight size={12} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Popular Categories Card */}
          <div className="glass-card p-4">
            <h5 className="text-white font-weight-bold mb-4" style={{ fontWeight: 700 }}>
              Shop By Categories
            </h5>

            {categoriesLoading ? (
              <div className="text-center py-4">
                <span className="spinner-border spinner-border-sm text-primary" role="status" />
              </div>
            ) : categories.length === 0 ? (
              <p className="text-secondary text-center py-3 m-0">No categories found.</p>
            ) : (
              <div className="row g-3">
                {categories.map((cat) => (
                  <div key={cat._id} className="col-6 col-sm-3">
                    <div
                      onClick={() => navigate(`/category/${cat._id}/products`)}
                      className="glass-card p-3 text-center cursor-pointer h-100 d-flex flex-column justify-content-between border-0 transition-all"
                      style={{ backgroundColor: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.01)')}
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="rounded mb-2.5 mx-auto"
                        style={{ width: '42px', height: '42px', objectFit: 'cover' }}
                      />
                      <h6 className="text-white text-truncate m-0" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                        {cat.name}
                      </h6>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right column: Recommended items and notifications */}
        <div className="col-12 col-lg-4 d-flex flex-column gap-4">
          {/* Notifications preview card */}
          <div className="glass-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="text-white font-weight-bold m-0" style={{ fontWeight: 700 }}>
                Recent Alerts
              </h5>
              {unreadCount > 0 && (
                <span className="badge bg-danger rounded-pill" style={{ fontSize: '0.7rem' }}>
                  {unreadCount} UNREAD
                </span>
              )}
            </div>

            {recentNotifications.length === 0 ? (
              <div className="text-center py-3 text-secondary">
                <FiBell size={24} className="mb-2 text-muted" />
                <p className="m-0" style={{ fontSize: '0.8rem' }}>Inbox is clean.</p>
              </div>
            ) : (
              <div className="d-flex flex-column gap-3.5">
                {recentNotifications.map((notif) => (
                  <div
                    key={notif._id}
                    onClick={() => navigate('/notifications')}
                    className="p-2.5 rounded cursor-pointer transition-all"
                    style={{
                      backgroundColor: notif.isRead ? 'rgba(255,255,255,0.01)' : 'rgba(99,102,241,0.04)',
                      borderLeft: notif.isRead ? '2px solid transparent' : '2px solid #4f46e5',
                    }}
                  >
                    <span className="d-block text-white font-weight-bold" style={{ fontSize: '0.82rem' }}>
                      {notif.title}
                    </span>
                    <small className="text-secondary text-truncate-2 d-block my-1" style={{ fontSize: '0.78rem' }}>
                      {notif.message}
                    </small>
                    <small className="text-muted" style={{ fontSize: '0.68rem' }}>
                      {new Date(notif.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Wishlist quick summary preview */}
          <div className="glass-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="text-white font-weight-bold m-0" style={{ fontWeight: 700 }}>
                My Wishlist ({wishlist.length})
              </h5>
              <button
                onClick={() => navigate('/wishlist')}
                className="btn btn-link text-decoration-none p-0 text-primary font-weight-bold"
                style={{ fontSize: '0.85rem' }}
              >
                Go to Wishlist
              </button>
            </div>

            {wishlist.length === 0 ? (
              <div className="text-center py-3 text-secondary">
                <FiHeart size={24} className="mb-2 text-muted" />
                <p className="m-0" style={{ fontSize: '0.8rem' }}>Wishlist is empty.</p>
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {wishlist.slice(0, 3).map((item) => (
                  <div
                    key={item._id}
                    className="d-flex align-items-center justify-content-between gap-2 p-2.5 rounded"
                    style={{ backgroundColor: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    <div className="d-flex align-items-center gap-2">
                      <img
                        src={item.imageUrl}
                        alt={item.productName}
                        className="rounded"
                        style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                      />
                      <span className="text-white font-weight-bold text-truncate" style={{ maxWidth: '110px', fontSize: '0.8rem' }}>
                        {item.productName}
                      </span>
                    </div>
                    <button
                      onClick={() => handleOrderNow(item._id)}
                      className="btn btn-sm btn-gradient py-1 px-2.5"
                      style={{ fontSize: '0.72rem' }}
                    >
                      Order
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Product Recommendations Showcase */}
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="text-white font-weight-bold m-0" style={{ fontWeight: 800 }}>
            Recommended Products For You
          </h4>
          <button
            onClick={() => navigate('/products')}
            className="btn btn-outline-secondary px-3 py-1.5 border-0 text-white font-weight-bold"
            style={{ backgroundColor: 'rgba(255,255,255,0.03)', fontSize: '0.85rem' }}
          >
            Explore Catalog
          </button>
        </div>

        {recommendedProducts.length === 0 ? (
          <p className="text-secondary text-center py-4 glass-card">No product recommendations currently available.</p>
        ) : (
          <div className="row g-4">
            {recommendedProducts.map((p) => {
              const isFav = wishlist.some((item) => item._id === p._id);
              return (
                <div key={p._id} className="col-12 col-sm-6 col-md-6 col-lg-3">
                  <div className="glass-card h-100 overflow-hidden d-flex flex-column justify-content-between">
                    {/* Cover Image */}
                    <div style={{ height: '170px', overflow: 'hidden', position: 'relative' }}>
                      <img src={p.imageUrl} alt={p.productName} className="w-100 h-100" style={{ objectFit: 'cover' }} />
                      
                      {/* Wishlist toggle */}
                      <button
                        onClick={() => toggleWishlist(p._id)}
                        className="btn btn-dark p-2 position-absolute top-3 end-3 border-0"
                        style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: '50%' }}
                      >
                        <FiHeart size={14} fill={isFav ? '#ef4444' : 'none'} className={isFav ? 'text-danger' : 'text-white'} />
                      </button>
                    </div>

                    {/* Details content */}
                    <div className="p-3.5 flex-grow-1 d-flex flex-column justify-content-between">
                      <div>
                        <h6 className="text-white font-weight-bold mb-1 text-truncate">{p.productName}</h6>
                        <small className="text-secondary d-block mb-3">${p.minimumPrice} - ${p.maximumPrice}</small>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          onClick={() => navigate(`/products/${p._id}`)}
                          className="btn btn-sm btn-outline-secondary flex-grow-1 border-0 text-white"
                          style={{ backgroundColor: 'rgba(255,255,255,0.02)', fontSize: '0.78rem' }}
                        >
                          Specs
                        </button>
                        <button
                          onClick={() => handleOrderNow(p._id)}
                          className="btn btn-sm btn-gradient flex-grow-1"
                          style={{ fontSize: '0.78rem' }}
                        >
                          Order
                        </button>
                      </div>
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

export default UserHome;
