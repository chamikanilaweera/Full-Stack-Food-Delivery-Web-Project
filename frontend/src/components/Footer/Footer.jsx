import React from 'react';
import './Footer.css';
import { assets } from '../../assets/assets';   // ✅ FIXED: import assets

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">

        {/* LEFT SECTION */}
        <div className="footer-content-left">
          <img src={assets.logo} alt="logo" />

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Qui, voluptas cumque. Iste obcaecati consequuntur repellat dicta.
          </p>

          <div className="footer-social-icons">   {/* ✅ FIXED class name */}
            <img src={assets.facebook_icon} alt="Facebook" />
            <img src={assets.twitter_icon} alt="Twitter" />
            <img src={assets.linkedin_icon} alt="LinkedIn" />
          </div>
        </div>

        {/* CENTER SECTION */}
        <div className="footer-content-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* RIGHT SECTION */}
        <div className="footer-content-right">
          <h2>Get In Touch</h2>
          <ul>
            <li>+94 703456789</li>
            <li>contact@foody.com</li>
          </ul>
        </div>

      </div>
      <hr/>
    <p className="footer-copyright">
            Copyright 2025 @ Tomato
    </p>
      
      
    </div>
  );
};

export default Footer;
