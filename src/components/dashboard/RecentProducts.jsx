import React from 'react';
import { FiEye, FiShoppingBag } from 'react-icons/fi';
import styles from './RecentProducts.module.css';

const RecentProducts = ({ products, onProductClick }) => {
  const displayed = (products || []).slice(0, 5);

  if (displayed.length === 0) {
    return (
      <div className={styles.emptyState}>
        <FiShoppingBag className={styles.emptyIcon} />
        <p className="m-0">No recent products available.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {displayed.map((p) => {
        const title = p.productName || p.name;
        const code = p.productCode || 'N/A';
        const img = p.imageUrl || p.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=80&q=80';
        const priceText = p.minimumPrice !== undefined && p.maximumPrice !== undefined
          ? `$${p.minimumPrice} - $${p.maximumPrice}`
          : p.minPrice !== undefined && p.maxPrice !== undefined
          ? `$${p.minPrice} - $${p.maxPrice}`
          : 'N/A';
        
        return (
          <div key={p._id} className={styles.item}>
            <div className={styles.leftInfo}>
              <img src={img} alt={title} className={styles.productImg} />
              <div className={styles.textDetails}>
                <h6 className={styles.productName}>{title}</h6>
                <span className={styles.productCode}>#{code}</span>
              </div>
            </div>

            <div className={styles.rightInfo}>
              <div className={styles.price}>{priceText}</div>
              <span
                className={`${styles.stockBadge} ${
                  p.isAvailable ? styles.inStock : styles.outOfStock
                }`}
              >
                {p.isAvailable ? 'In Stock' : 'Out of Stock'}
              </span>
              <button
                className={styles.viewBtn}
                onClick={() => onProductClick && onProductClick(p._id)}
                title="View Product Details"
              >
                <FiEye size={14} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RecentProducts;
