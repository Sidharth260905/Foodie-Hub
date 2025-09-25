import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ cartItemsCount }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const location = useLocation();

  const handleMenuToggle = () => {
    setMobileMenuOpen(prev => !prev);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
  };

  const toggleProfileDropdown = () => {
    setProfileDropdownOpen(prev => !prev);
  };

  const closeProfileDropdown = () => {
    setProfileDropdownOpen(false);
  };

  // Check if current route matches the link
  const isActiveLink = (path) => {
    // Home page can be accessed via both '/' and '/home'
    if (path === '/' && (location.pathname === '/' || location.pathname === '/home')) {
      return true;
    }
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🍕 Foodie Hub
        </Link>
        
        <div className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActiveLink('/') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link 
            to="/menu" 
            className={`nav-link ${isActiveLink('/menu') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Menu
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${isActiveLink('/about') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            About
          </Link>
          <Link 
            to="/contact" 
            className={`nav-link ${isActiveLink('/contact') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Contact
          </Link>
          <Link 
            to="/cart" 
            className={`nav-link cart-link ${isActiveLink('/cart') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            🛒 Cart {cartItemsCount > 0 && <span className="cart-badge">{cartItemsCount}</span>}
          </Link>
          
          {/* Profile Dropdown */}
          <div className="profile-dropdown">
            <button 
              className="profile-btn"
              onClick={toggleProfileDropdown}
            >
              👤 Profile
            </button>
            {profileDropdownOpen && (
              <div className="dropdown-menu">
                <Link 
                  to="/profile" 
                  className="dropdown-item"
                  onClick={closeProfileDropdown}
                >
                  👤 My Profile
                </Link>
                <Link 
                  to="/profile" 
                  className="dropdown-item"
                  onClick={closeProfileDropdown}
                >
                  📋 Order History
                </Link>
                <div className="dropdown-divider"></div>
                <button 
                  className="dropdown-item logout-btn"
                  onClick={() => {
                    closeProfileDropdown();
                    // Add logout logic here
                    alert('Logout functionality to be implemented!');
                  }}
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="nav-toggle" onClick={handleMenuToggle}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;