import React from 'react';
import './DiscountBanner.css';
import bf1 from '../assets/bf1.png'; // Importing the first banner image
import bf2 from "../assets/bf2.png"; // Importing the second banner image

const DiscountBanner = () => {
  return (
    <div className="banner-container">
      <div className="banner-card">
        <div className="banner-content">
          <h3 className="banner-title">Get $5 off your first order</h3>
          <p className="banner-subtitle">Delivery by 6:15am | Expires Aug 5</p>
          <button className="shop-now-button">Shop Now</button>
        </div>
        <img src={bf1} alt="Discount Banner 1" className="banner-image" />
      </div>

      <div className="banner-card">
        <div className="banner-content">
          <h3 className="banner-title">Get $5 off your first order</h3>
          <p className="banner-subtitle">Delivery by 6:15am | Expires Aug 5</p>
          <button className="shop-now-button">Shop Now</button>
        </div>
        <img src={bf2} alt="Discount Banner 2" className="banner-image" />
      </div>
    </div>
  );
};

export default DiscountBanner;
