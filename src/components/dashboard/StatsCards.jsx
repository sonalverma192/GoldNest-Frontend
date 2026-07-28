import React from 'react';
import { FiGrid, FiLayers, FiShoppingBag, FiClock } from 'react-icons/fi';
import styles from './StatsCards.module.css';

const StatsCards = ({ stats, isAdmin, onNavigate }) => {
  const cardsConfig = isAdmin
    ? [
        {
          key: 'categories',
          title: 'Total Categories',
          value: stats.categories || 0,
          icon: <FiGrid />,
          target: '/admin/categories',
          trend: '+5.4%',
          trendDir: 'up',
          progress: 65,
        },
        {
          key: 'products',
          title: 'Active Products',
          value: stats.products || 0,
          icon: <FiLayers />,
          target: '/admin/products',
          trend: '+12.3%',
          trendDir: 'up',
          progress: 80,
        },
        {
          key: 'orders',
          title: 'Orders Received',
          value: (stats.orders || []).filter((o) => o.product && o.user).length,
          icon: <FiShoppingBag />,
          target: '/admin/orders',
          trend: '+18.7%',
          trendDir: 'up',
          progress: 72,
        },
        {
          key: 'pending',
          title: 'Pending Shipments',
          value: stats.pendingOrdersCount || 0,
          icon: <FiClock />,
          target: '/admin/orders?status=pending',
          trend: '-2.5%',
          trendDir: 'down',
          progress: 40,
        },
      ]
    : [
        {
          key: 'orders',
          title: 'My Placed Orders',
          value: (stats.orders || []).filter((o) => o.product && o.user).length,
          icon: <FiShoppingBag />,
          target: '/orders',
          trend: 'Active',
          trendDir: 'up',
          progress: 90,
        },
        {
          key: 'pending',
          title: 'Awaiting Approvals',
          value: stats.pendingOrdersCount || 0,
          icon: <FiClock />,
          target: '/orders',
          trend: 'Fulfillment',
          trendDir: 'up',
          progress: 50,
        },
      ];

  return (
    <div className={styles.grid}>
      {cardsConfig.map((card) => (
        <div
          key={card.key}
          className={styles.card}
          onClick={() => onNavigate && onNavigate(card.target)}
        >
          <div>
            <div className={styles.header}>
              <h6 className={styles.title}>{card.title}</h6>
              <span className={styles.iconWrapper}>{card.icon}</span>
            </div>
            <h3 className={styles.value}>{card.value}</h3>
          </div>

          <div>
            <div className={styles.progressContainer}>
              <div className={styles.progressBar} style={{ width: `${card.progress}%` }} />
            </div>
            <div className={styles.footer}>
              <span className={styles.trendText}>Status target progress</span>
              <span
                className={`${styles.trendBadge} ${
                  card.trendDir === 'up' ? styles.trendUp : styles.trendDown
                }`}
              >
                {card.trend}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
