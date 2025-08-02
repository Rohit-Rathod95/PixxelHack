import React from 'react';
import './Home.css';
import GalaxyBackground from '../components/GalaxyBackgroud';
import '../styles/glitch.css';



const Home = () => {
  return (
    <div className="home-container">
      <GalaxyBackground />


      <div className="main-content">
        <h1 className="glitch-text"><em>TECHSPARK 2025</em></h1>
        <p className="subtitle">Ignite Innovation. Shape the Future.</p>
        <button className="cta-button">Explore TechSpark</button>
      </div>
    </div>
  );
};

export default Home;
