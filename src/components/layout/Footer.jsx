import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand block */}
          <div className={styles.brandCol}>
            <h4 className={styles.logo}>
              Gold<span className={styles.logoAccent}>Nest</span>
            </h4>
            <p className={styles.tagline}>
              Crafting premium, bespoke gold jewelry tailored to your milestones. Browse our curated catalogs and initiate custom order requests with ease.
            </p>
            <div className={styles.socials}>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className={styles.socialIcon}>
                <FiFacebook size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className={styles.socialIcon}>
                <FiInstagram size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className={styles.socialIcon}>
                <FiTwitter size={16} />
              </a>
            </div>
          </div>

          {/* Catalog links */}
          <div>
            <h6 className={styles.colTitle}>Shop Catalog</h6>
            <ul className={styles.links}>
              <li>
                <Link to="/products" className={styles.link}>
                  All Jewelry Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className={styles.link}>
                  Browse Collections
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className={styles.link}>
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Account links */}
          <div>
            <h6 className={styles.colTitle}>My Account</h6>
            <ul className={styles.links}>
              <li>
                <Link to="/profile" className={styles.link}>
                  Profile Settings
                </Link>
              </li>
              <li>
                <Link to="/orders" className={styles.link}>
                  Fulfillment Orders
                </Link>
              </li>
              <li>
                <Link to="/notifications" className={styles.link}>
                  System Notifications
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h6 className={styles.colTitle}>Customer Support</h6>
            <ul className={styles.links}>
              <li>
                <a href="#faq" className={styles.link}>
                  Fulfillment FAQs
                </a>
              </li>
              <li>
                <a href="#support" className={styles.link}>
                  Initiate Support ticket
                </a>
              </li>
              <li>
                <a href="#privacy" className={styles.link}>
                  Privacy & Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row: Copyright & payment symbols */}
        <div className={styles.bottomRow}>
          <p className={styles.copyright}>
            &copy; {currentYear} GoldNest Jewelry. All Rights Reserved. Designed for premium custom jeweler fulfillments.
          </p>
          <div className={styles.payments}>
            <span className={styles.paymentBadge}>VISA</span>
            <span className={styles.paymentBadge}>MC</span>
            <span className={styles.paymentBadge}>AMEX</span>
            <span className={styles.paymentBadge}>APPLE PAY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
