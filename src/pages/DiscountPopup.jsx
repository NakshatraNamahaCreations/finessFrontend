import React, { useState, useEffect } from 'react';
import './DiscountPopup.css';
import spOfferImage from '../assets/spoffer.jpg';
import bannerImage from '../assets/banner-right.png';

const DiscountPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);

  const closePopup = () => {
    setIsVisible(false);
  };

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (isVisible) {
      const closeTimer = setTimeout(() => {
        setIsVisible(false);
      }, 15000);
      return () => clearTimeout(closeTimer);
    }
  }, [isVisible]);

  useEffect(() => {
    if (timeLeft > 0 && isVisible) {
      const interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timeLeft, isVisible]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isVisible) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        {/* Close button */}
        <button onClick={closePopup} className="popup-close-btn">×</button>

        <div className="popup-content">
          {/* Left Section - Banner Image */}
          <div className="popup-left-image">
            <img src={bannerImage} alt="Banner" className="banner-img" />
          </div>

          {/* Middle Section - Offer Details */}
          <div className="popup-center">
            <div className="limited-badge">
              <span className="sparkle-icon">✨</span>
              <span className="limited-text">Limited Offer</span>
            </div>
            
            <h2 className="popup-title">Midnight Sale!</h2>

            <div className="discount-badge">
              <span className="discount-text">60% OFF</span>
            </div>

            <p className="popup-message">
              Don't miss this amazing deal on your favorite products!
            </p>

            <div className="countdown-timer">
              <span className="timer-icon">⏰</span>
              <div className="timer-content">
                <p className="timer-label">Ends in</p>
                <p className="timer-value">{formatTime(timeLeft)}</p>
              </div>
            </div>

            <button className="shop-now-btn">Shop Now</button>
          </div>

          {/* Right Section - Special Offer Image */}
          <div className="popup-right-image">
            <div className="image-container">
              <img src={spOfferImage} alt="Special Offer" className="spoffer-img" />
              <div className="hot-deal-badge">🔥 HOT</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscountPopup;