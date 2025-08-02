import React, { useEffect, useState } from 'react';
import './Loader.css';

const Loader = () => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setFadeOut(true), 300);
          return 100;
        }
        return prev + 1;
      });
    }, 30); // Adjust speed of progress here

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`loader-wrapper ${fadeOut ? 'fade-out' : ''}`}>
      <div className="loader-counter">{progress}%</div>
      <div className="loader-text-container">
        <p className="static-text glitch" data-text="WELCOME TO">WELCOME TO</p>
        <p className="static-text glitch" data-text="SHRI RAMDEOBABA COLLEGE OF ENGINEERING AND MANAGEMENT, NAGPUR">
          SHRI RAMDEOBABA COLLEGE OF ENGINEERING AND MANAGEMENT, NAGPUR
        </p>
        <p className="static-text glitch" data-text="YOUR EVENT JOURNEY">YOUR EVENT JOURNEY</p>

        <div className="loading-text">
        <div className="loading-text-fg-wrapper" style={{ width: `${progress}%` }}>

            <div className="loading-text-fg">IS BOOTING UP</div>
        </div>


        <p className="sub-text visible">Loading, please wait...</p>
      </div>
    </div>
    </div>
  );
};

export default Loader;
