import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="container text-center">
        <p className="footer-text">
          &copy; {currentYear} <span className="footer-logo">GoldNest</span>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
