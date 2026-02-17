import React from 'react';
import { FaLeaf, FaShieldAlt, FaMagic } from 'react-icons/fa'; // Fixed: Changed FaSparkles to FaMagic
import './ProductFeatures.css';

const ProductFeatures = () => {
  const features = [
    {
      id: 1,
      title: "Natural Ingredients",
      desc: "Power of nature nutrition to find the good stuff in our formulas.",
      icon: <FaLeaf />,
      className: "card-natural"
    },
    {
      id: 2,
      title: "Safe for Health",
      desc: "Approved by health experts to keep your house dirt-free safely.",
      icon: <FaShieldAlt />,
      className: "card-health"
    },
    {
      id: 3,
      title: "Added Supplements",
      desc: "We use a wide range of natural and health-focused components.",
      icon: <FaMagic />, // Using FaMagic which is a valid export
      className: "card-shine"
    }
  ];

  return (
    <section className="features-section">
      <div className="features-container">
        {features.map((item) => (
          <div key={item.id} className={`feature-card ${item.className}`}>
            <div className="icon-holder">
              {item.icon}
            </div>
            <div className="feature-info">
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductFeatures;