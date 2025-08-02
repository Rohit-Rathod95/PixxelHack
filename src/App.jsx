// src/App.jsx

import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import HomePage from './pages/Home';
import AboutPage from './pages/AboutPage';
import SchedulePage from './pages/SchedulePage';
import RegisterPage from './pages/RegisterPage';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import Loader from './components/Loader';
import GalaxyBackground from './components/GalaxyBackgroud';

const AnimatedRoutes = () => {
  const location = useLocation();
  const [showTransition, setShowTransition] = useState(true);
  const [currentPath, setCurrentPath] = useState(location.pathname);

  useEffect(() => {
    if (location.pathname !== currentPath) {
      setShowTransition(true);
      setTimeout(() => {
        setCurrentPath(location.pathname);
        setShowTransition(false);
      }, 2000); // duration of transition
    } else {
      setShowTransition(false);
    }
  }, [location.pathname, currentPath]);

  return (
    <>
      {showTransition && <PageTransition onFinish={() => {}} />}

      {!showTransition && (
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      )}
    </>
  );
};

const App = () => {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowLoader(false);
    }, 3000); // loader stays for 3 seconds

    return () => clearTimeout(timeout);
  }, []);

  if (showLoader) return (
    <>
      <GalaxyBackground />
      <Loader />
    </>
  );

  return (
    <Router>
      <GalaxyBackground /> {/* ✨ Renders once in the background */}
      <Navbar />
      <AnimatedRoutes />
      <Footer />
    </Router>
  );
};

export default App;
