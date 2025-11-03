import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__title">Aziz Ahmad Hussaini</p>

      <div className="footer__social">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer__icon">
          <i className="bx bxl-facebook"></i>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer__icon">
          <i className="bx bxl-instagram"></i>
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer__icon">
          <i className="bx bxl-twitter"></i>
        </a>
      </div>

      <p className="footer__copy">&#169; {new Date().getFullYear()} Aziz Ahmad Hussaini. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
