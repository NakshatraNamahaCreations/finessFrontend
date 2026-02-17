import React from 'react';
import { FaHandsHelping, FaShoppingCart, FaTruck } from 'react-icons/fa'; // Importing icons for the steps
import './StepsProcess.css';

const StepsProcess = () => {
  return (
    <div className="steps-container">
      <div className="step-card step-1">
        <div className="icon-wrapper">
          <FaHandsHelping className="step-icon" />
        </div>
        <div className="text-wrapper">
          <h4>Pick a Starter Option</h4>
          <p>Choose from select produce to start. Keep, add, or remove items.</p>
        </div>
      </div>

      <div className="arrow-container">
        <span className="arrow">→</span>
      </div>

      <div className="step-card step-2">
        <div className="icon-wrapper">
          <FaShoppingCart className="step-icon" />
        </div>
        <div className="text-wrapper">
          <h4>Shop Groceries</h4>
          <p>Add in your grocery staples, snacks, and other favorite pantry items every week.</p>
        </div>
      </div>

      <div className="arrow-container">
        <span className="arrow">→</span>
      </div>

      <div className="step-card step-3">
        <div className="icon-wrapper">
          <FaTruck className="step-icon" />
        </div>
        <div className="text-wrapper">
          <h4>We Deliver. You Enjoy.</h4>
          <p>Save yourself a trip to the store and enjoy tasty meals – how delicious is that?</p>
        </div>
      </div>
    </div>
  );
};

export default StepsProcess;
