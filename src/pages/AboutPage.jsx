import React from 'react';
import { motion } from 'framer-motion';
import './AboutPage.css';
import '../styles/glitch.css'

const AboutPage = () => {
  return (
    <motion.div
      className="about-container"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="glitch-text" data-text="About TechSpark">About TechSpark</h1>
      <p className="about-para">
        Welcome to TechSpark 2025 — a celebration of innovation, coding brilliance, and student creativity. Hosted by
        <span className="highlight"> Shri Ramdeobaba College of Engineering and Management, Nagpur</span>,
        this fest brings together the brightest minds to compete, collaborate, and create the future.
      </p>

      <p className="about-para">
        Whether you’re a coder, designer, hacker, or dreamer — this is your platform to shine. Join us for an electrifying lineup of hackathons, workshops, talks, and surprises.
      </p>
    </motion.div>
  );
};

export default AboutPage;
