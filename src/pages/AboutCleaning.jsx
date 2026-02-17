import React from 'react';
import { FaPlay } from 'react-icons/fa';
import { FaUser, FaAward, FaBuilding, FaUsers } from 'react-icons/fa'; // Importing the required icons
import './AboutCleaning.css';
const AboutCleaning = () => {
  return (
    <div className="about-cleaning-container">
      <div className="about-cleaning-left">
        <h2>ABOUT CLEANING</h2>
        <h3>DEEP CLEANING IN YOUR CITY</h3>
        <button className="play-button">
          <FaPlay />
        </button>
      </div>

      <div className="about-cleaning-right">
        <div className="stat-card">
          <FaUsers className="stat-icon" />
          <h4>950+ <span>Happy Clients</span></h4>
        </div>
        <div className="stat-card">
          <FaAward className="stat-icon" />
          <h4>45+ <span>Award Winner</span></h4>
        </div>
        <div className="stat-card">
          <FaBuilding className="stat-icon" />
          <h4>400+ <span>Completed Projects</span></h4>
        </div>
        <div className="stat-card">
          <FaUser className="stat-icon" />
          <h4>100+ <span>Team Members</span></h4>
        </div>
      </div>
    </div>
  );
};

export default AboutCleaning;
