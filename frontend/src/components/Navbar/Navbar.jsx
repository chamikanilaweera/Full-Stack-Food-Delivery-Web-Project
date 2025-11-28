import React, { useState, useContext } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import search_icon from '../../assets/search_icon.png';
import basket_icon from '../../assets/basket_icon.png';
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import { assets } from '../../assets/assets';

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [dropdownOpen, setDropdownOpen] = useState(false); // toggle dropdown
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
    setDropdownOpen(false);
  };

  return (
    <div className="navbar">
      {/* Logo */}
      <Link to='/'><img src={logo} alt="Logo" className="logo" /></Link>

      {/* Menu */}
      <ul className="navbar-menu">
        <li>
          <Link to="/" onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>
            Home
          </Link>
        </li>
        <li>
          <a href="#explore-menu" onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>
            Menu
          </a>
        </li>
        <li>
          <a href="#app-download" onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>
            Mobile App
          </a>
        </li>
        <li>
          <a href="#footer" onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>
            Contact Us
          </a>
        </li>
      </ul>

      {/* Right Side */}
      <div className="navbar-right">
        <img src={search_icon} alt="Search" />

        <div className="navbar-cart-icon">
          <Link to='/cart'><img src={basket_icon} alt="Basket" /></Link>
          {getTotalCartAmount() > 0 && <div className="dot"></div>}
        </div>

        {!token ? (
          <button onClick={() => setShowLogin(true)}>Sign In</button>
        ) : (
          <div className='navbar-profile'>
            <img
              src={assets.profile_icon}
              alt="Profile"
              className="profile-icon"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            />

            {dropdownOpen && (
              <ul className="nav-profile-dropdown">
                <li>
                  <img src={assets.profile_icon} alt="Profile" />
                  <p>Profile</p>
                </li>
                <li>
                  <img src={assets.bag_icon} alt="Orders" />
                  <p>Orders</p>
                </li>
                <hr />
                <li onClick={handleLogout}>
                  <img src={assets.logout_icon} alt="Logout" />
                  <p>Logout</p>
                </li>
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
