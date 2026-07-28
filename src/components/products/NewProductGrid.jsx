import React from 'react';
import { FiHeart, FiStar, FiInfo, FiShoppingBag, FiEdit, FiTrash2, FiEye, FiEyeOff } from 'react-icons/fi';
import styles from './NewProductGrid.module.css';

const NewProductGrid = ({
  products,
  wishlist = [],
  toggleWishlist,
  onOrderNow,
  onViewDetails,
  isAdmin,
  onEdit,
  onDelete,
  onToggleFeatured,
  onToggleStatus,
}) => {
  return (
    <div className={styles.grid}>
      {(products || []).map((product) => {
        const isFav = wishlist.some((item) => item._id === product._id);
        const rating = 4.2;
        const reviewCount = 28;

        const stars = Array.from({ length: 5 }, (_, index) => (
          <FiStar
            key={index}
            fill={index < Math.floor(rating) ? '#f59e0b' : 'none'}
            color={index < Math.floor(rating) ? '#f59e0b' : '#64748b'}
            size={12}
          />
        ));

        const title = product.productName || product.name;
        const code = product.productCode || 'N/A';
        const img = product.imageUrl || product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=80&q=80';
        const priceRange = product.minimumPrice !== undefined && product.maximumPrice !== undefined
          ? `$${product.minimumPrice} - $${product.maximumPrice}`
          : product.minPrice !== undefined && product.maxPrice !== undefined
          ? `$${product.minPrice} - $${product.maxPrice}`
          : 'N/A';

        return (
          <div key={product._id} className={styles.card}>
            {/* Aspect-Ratio Cover image */}
            <div className={styles.imgWrapper}>
              <img src={img} alt={title} className={styles.img} />
              
              {product.isFeatured && (
                <div className={styles.badgeFeatured}>
                  <FiStar size={10} fill="#fff" style={{ marginRight: '2px' }} />
                  <span>FEATURED</span>
                </div>
              )}

              <button
                className={styles.favBtn}
                onClick={() => toggleWishlist && toggleWishlist(product._id)}
                title={isFav ? 'Remove Favorite' : 'Save to Wishlist'}
              >
                <FiHeart size={14} fill={isFav ? '#ef4444' : 'none'} color={isFav ? '#ef4444' : '#fff'} />
              </button>
            </div>

            {/* Content Body Details */}
            <div className={styles.cardBody}>
              <div>
                <div className={styles.metaRow}>
                  <span className={styles.catBadge}>{product.category?.name || 'Jewelry'}</span>
                  <span className={styles.productCode}>#{code}</span>
                </div>

                <h5 className={styles.title} title={title}>{title}</h5>

                <div className={styles.ratingRow}>
                  <div className={styles.stars}>{stars}</div>
                  <span className={styles.ratingText}>({reviewCount})</span>
                </div>

                <p className={styles.desc}>{product.description}</p>
              </div>

              <div>
                <div className={styles.priceRow}>
                  <span className={styles.price}>{priceRange}</span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 600, color: product.isAvailable ? '#10b981' : '#ef4444' }}>
                    {product.isAvailable ? 'IN STOCK' : 'OUT OF STOCK'}
                  </span>
                </div>

                <div className={styles.actionRow}>
                  <button
                    className={styles.btnSpecs}
                    onClick={() => onViewDetails && onViewDetails(product._id)}
                  >
                    <FiInfo size={13} />
                    <span>Specs</span>
                  </button>
                  <button
                    className={styles.btnOrder}
                    disabled={!product.isAvailable}
                    onClick={() => onOrderNow && onOrderNow(product)}
                  >
                    <FiShoppingBag size={13} />
                    <span>Order</span>
                  </button>
                </div>

                {/* Admin Management controls */}
                {isAdmin && (
                  <div className={styles.adminRow}>
                    <button
                      className={styles.adminBtn}
                      onClick={() => onToggleStatus && onToggleStatus(product)}
                      title={product.isActive ? 'Deactivate Product' : 'Activate Product'}
                    >
                      {product.isActive ? <FiEye size={13} /> : <FiEyeOff size={13} className="text-danger" />}
                    </button>
                    <button
                      className={styles.adminBtn}
                      onClick={() => onToggleFeatured && onToggleFeatured(product)}
                      title={product.isFeatured ? 'Unmark Featured' : 'Mark Featured'}
                    >
                      <FiStar size={13} fill={product.isFeatured ? '#f59e0b' : 'none'} color={product.isFeatured ? '#f59e0b' : '#64748b'} />
                    </button>
                    <button
                      className={styles.adminBtn}
                      onClick={() => onEdit && onEdit(product)}
                      title="Edit Product"
                    >
                      <FiEdit size={13} />
                    </button>
                    <button
                      className={styles.adminBtnDelete}
                      onClick={() => onDelete && onDelete(product._id)}
                      title="Delete Product"
                    >
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NewProductGrid;
