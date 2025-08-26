import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Navbar.css';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [shrink, setShrink] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShrink(true);
      } else {
        setShrink(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['home', 'teams', 'matches', 'players', 'news'];

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark custom-navbar ${shrink ? 'shrink' : ''}`}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🏀 BB Buzz</Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse justify-content-end ${isCollapsed ? '' : 'show'}`}>
          <div className="navbar-nav">
            {navItems.map((item, index) => (
              <motion.div key={index} whileHover={{ scale: 1.1 }}>
                <Link
                  className="nav-link mx-2 text-white custom-nav-link"
                  to={item === 'home' ? '/' : `/${item}`}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
