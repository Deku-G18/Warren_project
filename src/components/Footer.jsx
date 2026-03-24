import React from "react";
import "../css/footer.css";

const Footer = () => {
  return (
    <footer className="footer mx-auto">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section ">
          <h2 className="logo">CrypoK9</h2>
          <p>Cryptok9 Africa specializes in breeding, selling and professionally training high-quality dogs. We are committed to discipline, health, and loyalty, providing reliable companions and security dogs tailored for Kenyan homes and businesses. Our experienced handlers ensure ethical breeding, proper care and ongoing support for every client</p>
        </div>

        {/* Links */}
        <div className="footer-section">
          <h3>Contact us</h3>
          <label>Call us on</label>
          <p>0112760466 or 0753864225</p>

          <label>Whatsupp Us On</label>
          <a href="www.wame.0753864225">0753864225</a>
        </div>

        {/* Socials */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="socials">
  <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
  <a href="https://www.instagram.com/INEVITEEZ" target="_blank" rel="noopener noreferrer">Instagram</a>
  <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
</div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 MyBrand. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;