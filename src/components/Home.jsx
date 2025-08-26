import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="overlay"></div>
      <motion.div
        className="home-content text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="display-3 gradient-text fw-bold mb-4">
          Welcome to BB Buzz
        </h1>
        <p className="lead mb-5 text-white">
          Explore all teams, players, matches, and latest basketball news
        </p>

        {/* ✅ Add the Explore Now button */}
        <Link to="/teams" className="btn home-btn px-4 py-2">
          Explore Now
        </Link>

        <p className="mt-5 text-white fst-italic">
          "Hard work beats talent when talent doesn’t work hard" 🏀
        </p>
      </motion.div>
    </div>
  );
};

export default Home;
