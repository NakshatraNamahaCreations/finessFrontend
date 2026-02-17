import React from 'react';
import './PetSafeEssentials.css';
// Replace with your actual product image (e.g., the pet food bags)
import productImg from '../assets/sk.png'; 

const PetSafeEssentials = () => {
  return (
    <section className="essentials-section">
      <div className="essentials-container">
        {/* Left Side: Product Display */}
        <div className="essentials-image-side">
          <div className="product-main-wrapper">
            <img src={productImg} alt="Pet Safe Products" className="essentials-img" />
          </div>
          {/* Floating Decorative Sparkles inspired by screenshot */}
          <div className="sparkle sp-1">✦</div>
          <div className="sparkle sp-2">✦</div>
        </div>

        {/* Right Side: Content */}
        <div className="essentials-content-side">
          <span className="essentials-label">Your Family Deserves The Best</span>
          <h2 className="essentials-title">
            Safe, Fun, And <br />
            Reliable Essentials
          </h2>
          <p className="essentials-description">
            Our cleaning solutions are crafted to be tough on dirt but 
            completely safe for your furry friends. Non-toxic, botanical 
            formulas that ensure a clean home without the harsh chemicals.
          </p>
          <button className="shop-now-pill">Shop Now</button>
        </div>
      </div>
      
      {/* Background Decorative Shapes */}
      <div className="floating-shape shape-1"></div>
      <div className="floating-shape shape-2"></div>
    </section>
  );
};

export default PetSafeEssentials;