import React from 'react';
import styles from './NewCategoryGrid.module.css';

const NewCategoryGrid = ({ categories, loading, onCategoryClick }) => {
  if (loading) {
    return (
      <div className={styles.loading}>
        <div className="spinner-border spinner-border-sm text-primary" role="status" />
      </div>
    );
  }

  if (!categories || categories.length === 0) {
    return (
      <div className={styles.empty}>
        <p className="m-0">No categories found.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {categories.map((cat) => {
        const title = cat.name || 'General';
        const img = cat.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=80&q=80';
        
        return (
          <div
            key={cat._id}
            className={styles.card}
            onClick={() => onCategoryClick && onCategoryClick(cat._id)}
          >
            <img src={img} alt={title} className={styles.img} />
            <h6 className={styles.name}>{title}</h6>
          </div>
        );
      })}
    </div>
  );
};

export default NewCategoryGrid;
