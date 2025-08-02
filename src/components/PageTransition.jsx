// src/components/PageTransition.jsx
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GalaxyBackground from './GalaxyBackgroud';
import './PageTransition.css';
import '../styles/glitch.css';

const PageTransition = ({ onFinish }) => {
  const [show, setShow] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setFadeOut(true);
    }, 1500);

    const timer2 = setTimeout(() => {
      setShow(false);
      onFinish();
    }, 2300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={`page-transition-wrapper ${fadeOut ? 'fade-out' : ''}`}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Galaxy background */}
          <GalaxyBackground />

          {/* Centered glitch text */}
          <div className="page-transition-content">
            <h1 className="transition-text glitch-text" data-text="TechSpark 2025">
              TechSpark 2025
            </h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageTransition;
