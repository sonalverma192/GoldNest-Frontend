import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ProductContext } from '../context/ProductContext';
import { OrderContext } from '../context/OrderContext';
import { NotificationContext } from '../context/NotificationContext';
import { api } from '../services/api';
import StatsCards from '../components/dashboard/StatsCards';
import NewCategoryGrid from '../components/categories/NewCategoryGrid';
import NewProductGrid from '../components/products/NewProductGrid';
import { FiHeart, FiBell, FiShoppingBag, FiArrowRight, FiActivity, FiSend, FiAward, FiGift, FiShield } from 'react-icons/fi';
import { toast } from 'react-toastify';
import styles from './NewUserHome.module.css';

const NewUserHome = () => {
  const { user } = useContext(AuthContext);
  const { products, toggleWishlist, wishlist } = useContext(ProductContext);
  const { myOrders, fetchMyOrders } = useContext(OrderContext);
  const { notifications, unreadCount } = useContext(NotificationContext);

  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [activeTab, setActiveTab] = useState('popular');

  useEffect(() => {
    const fetchCategories = async () => {
      setCategoriesLoading(true);
      try {
        const res = await api.get('/categories?limit=4');
        if (res.success) {
          setCategories(res.data || []);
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

  const handleOrderNow = (product) => {
    const prodId = typeof product === 'object' ? product._id : product;
    navigate(`/products/${prodId}/order`);
  };

  const handleViewDetails = (productId) => {
    navigate(`/products/${productId}`);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      toast.success('Thank you for subscribing to the GoldNest newsletter!');
      setEmailInput('');
    } else {
      toast.error('Please enter a valid email address');
    }
  };

  // Setup dynamic segments of products
  const availableProducts = products.filter((p) => p.isAvailable && p.isActive);
  
  // Popular Products (featured products first)
  const popularProducts = [...availableProducts]
    .sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
    .slice(0, 4);

  // Latest Products
  const latestProducts = [...availableProducts]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  // Trending Products
  const trendingProducts = availableProducts.slice(1, 5).length > 0 
    ? availableProducts.slice(1, 5) 
    : availableProducts;

  // Best Selling Products
  const bestSellingProducts = availableProducts.slice(2, 6).length > 0 
    ? availableProducts.slice(2, 6) 
    : availableProducts;

  const currentTabProducts = () => {
    switch (activeTab) {
      case 'latest':
        return latestProducts;
      case 'trending':
        return trendingProducts;
      case 'bestSeller':
        return bestSellingProducts;
      case 'popular':
      default:
        return popularProducts;
    }
  };

  // Filter latest orders (last 3 items)
  const recentOrders = myOrders.filter((order) => order.product && order.user).slice(0, 3);

  return (
    <div className={styles.userContainer}>
      {/* 1. Large Hero Banner */}
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroTag}>Exclusive Jewelry</span>
          <h1 className={styles.heroTitle}>
            Bespoke Crafted <br />
            <span className={styles.heroTitleAccent}>Gold Jewelry</span>
          </h1>
          <p className={styles.heroDesc}>
            Discover fine, hand-polished gold pieces made for your life's special moments. Request customizations and track your fulfillments with ease.
          </p>
          <div className={styles.heroActions}>
            <button className={styles.btnExplore} onClick={() => navigate('/products')}>
              <FiShoppingBag />
              <span>Explore Collection</span>
            </button>
            <button 
              className="btn btn-outline-secondary text-white border-0 py-2.5 px-4"
              onClick={() => navigate('/categories')}
            >
              <span>View Collections</span>
            </button>
          </div>
        </div>
        <div className={styles.heroImgContainer}>
          <img 
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80" 
            alt="Gold Rings Hero" 
            className={styles.heroImg}
          />
        </div>
      </div>

      {/* 2. Featured Categories */}
      <div>
        <div className={styles.sectionTitleRow}>
          <div>
            <h3 className={styles.sectionTitle}>Shop By Collections</h3>
            <p className={styles.sectionSubtitle}>Browse our curated jewelry categories.</p>
          </div>
          <button className={styles.viewAllBtn} onClick={() => navigate('/categories')}>
            <span>View All Collections</span>
            <FiArrowRight />
          </button>
        </div>
        <NewCategoryGrid
          categories={categories}
          loading={categoriesLoading}
          onCategoryClick={(id) => navigate(`/category/${id}/products`)}
        />
      </div>

      {/* 3. Product Catalog Segments (Tabbed Spotlights) */}
      <div>
        <div className={styles.sectionTitleRow}>
          <div>
            <h3 className={styles.sectionTitle}>Curated Spotlights</h3>
            <p className={styles.sectionSubtitle}>Handpicked fine gold collections cataloged for you.</p>
          </div>
        </div>

        <div className={styles.spotlightTabs}>
          <button
            className={`${styles.tabBtn} ${activeTab === 'popular' ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab('popular')}
          >
            Popular Products
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === 'latest' ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab('latest')}
          >
            Latest Arrivals
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === 'trending' ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab('trending')}
          >
            Trending Jewelry
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === 'bestSeller' ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab('bestSeller')}
          >
            Best Selling Products
          </button>
        </div>

        <NewProductGrid
          products={currentTabProducts()}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          onOrderNow={handleOrderNow}
          onViewDetails={handleViewDetails}
          isAdmin={false}
        />
      </div>

      {/* 4. Special Offers Section */}
      <div className={styles.offersBanner}>
        <div className={styles.offerContent}>
          <span className={styles.offerTag}>Seasonal Event</span>
          <h2 className={styles.offerTitle}>Exclusive Custom Jewelries Offers</h2>
          <p className={styles.offerDesc}>
            Upgrade your bridal sets or wedding jewelry with personalized weight configurations. Place orders this week and secure a flat 20% discount on custom fulfillments.
          </p>
        </div>
        <div className={styles.promoCodeCard}>
          <span className={styles.promoLabel}>Use Checkout Code</span>
          <div className={styles.promoCode}>GOLD20</div>
          <span style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>Apply code during checkout order configuration.</span>
        </div>
      </div>

      {/* 5. Newsletter Section */}
      <div className={styles.newsletter}>
        <h2 className={styles.newsletterTitle}>Stay Connected</h2>
        <p className={styles.newsletterDesc}>
          Subscribe to recieve early announcements on restocks, seasonal collection drops, and custom jewelry care guidelines.
        </p>
        <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
          <input
            type="email"
            placeholder="Enter your email address"
            className={styles.newsletterInput}
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            required
          />
          <button type="submit" className={styles.newsletterBtn}>
            <FiSend style={{ marginRight: '6px' }} />
            <span>Subscribe</span>
          </button>
        </form>
      </div>

      {/* 6. Profile Quick Console summary widgets (Wishlist + Timeline) */}
      <div className={styles.consoleWidgets}>
        {/* Wishlist Summary Preview */}
        <div className={styles.contentCard}>
          <div className={styles.cardHeader}>
            <h5 className={styles.cardTitle}>Wishlist Summary</h5>
            <button className={styles.viewAllBtn} onClick={() => navigate('/wishlist')}>
              <span>Saved Items ({wishlist.length})</span>
              <FiArrowRight />
            </button>
          </div>

          {wishlist.length === 0 ? (
            <div className={styles.wishlistEmpty}>
              <FiHeart className={styles.wishlistEmptyIcon} />
              <p className="m-0" style={{ fontSize: '0.85rem' }}>Your saved wishlist is empty.</p>
            </div>
          ) : (
            <div className={styles.wishlistList}>
              {wishlist.slice(0, 3).map((item) => (
                <div key={item._id} className={styles.wishlistItem}>
                  <div className={styles.wishlistLeft}>
                    <img src={item.imageUrl || item.image} alt={item.productName} className={styles.wishlistImg} />
                    <span className={styles.wishlistTitle} title={item.productName || item.name}>
                      {item.productName || item.name}
                    </span>
                  </div>
                  <button className={styles.btnOrderSmall} onClick={() => handleOrderNow(item._id)}>
                    Order
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Orders Timeline */}
        <div className={styles.timelineCard}>
          <div className={styles.cardHeader}>
            <h5 className={styles.cardTitle}>Fulfillment Timeline</h5>
            <button className={styles.viewAllBtn} onClick={() => navigate('/orders')}>
              <span>View History</span>
              <FiArrowRight />
            </button>
          </div>

          {recentOrders.length === 0 ? (
            <div className="text-center py-4 text-secondary">
              <FiActivity size={32} className="mb-2 text-muted" />
              <p className="m-0" style={{ fontSize: '0.85rem' }}>No orders placed yet.</p>
            </div>
          ) : (
            <div className={styles.timeline}>
              {recentOrders.map((order) => {
                const orderNum = order.orderNumber || order._id.slice(-6).toUpperCase();
                const pName = order.product?.name || order.product?.productName || 'Gold Jewelry';
                
                const getTimelineDot = (status) => {
                  switch (status) {
                    case 'completed': return styles.timelineDotCompleted;
                    case 'confirmed': return styles.timelineDotConfirmed;
                    case 'inProgress':
                    case 'in-progress': return styles.timelineDotInProgress;
                    case 'rejected': return styles.timelineDotRejected;
                    default: return styles.timelineDotPending;
                  }
                };

                return (
                  <div key={order._id} className={styles.timelineItem}>
                    <div className={getTimelineDot(order.status)} />
                    <div className={styles.timelineContent}>
                      <div>
                        <h6 className={styles.timelineTitle}>Order #{orderNum}</h6>
                        <p className={styles.timelineSubtitle}>
                          {pName} ({order.quantity} qty) • {order.selectedWeight}g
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
                          {order.status === 'inProgress' ? 'In Progress' : order.status}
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
    </div>
  );
};

export default NewUserHome;
