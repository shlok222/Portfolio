import React from 'react';
import { motion } from 'framer-motion';
import './Hero.scss';

const Hero = () => {
  return (
    <div className="hero" id="home">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-text">
            <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hi, I'm <span className="highlight">Shlok Bhargude</span>
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Full-Stack Blockchain Developer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Specializing in Web3, Cross-Chain Solutions, and Developer Education
          </motion.p>
          <motion.div
            className="cta-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <a href="#projects" className="primary-btn">
              View My Work
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </motion.div>
          </div>
          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <img src="/images/photo_6190394195915684911_c.jpg" alt="Shlok Bhargude" />
          </motion.div>
        </motion.div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </div>
  );
};

export default Hero;
