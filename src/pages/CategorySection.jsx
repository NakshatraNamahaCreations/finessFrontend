import React from "react";
import "./CategorySection.css";

// Your category images
import catFloor from "../assets/fs1.png";
import catLaundry from "../assets/fs2.png";
import catDish from "../assets/fs3.png";
import catToilet from "../assets/fs4.png";
import catHandwash from "../assets/fs5.png";
import autocare from "../assets/fs6.png";

export default function CategorySection() {
  const categories = [
    { name: "Floor & Home Cleaners", count: "", image: catFloor, bgColor: "#fce7e4" },
    { name: "Laundry & Fabric Care", count: "", image: catLaundry, bgColor: "#d1f7e8" },
    { name: "Dish & Kitchen Care", count: "", image: catDish, bgColor: "#ffecd2" },
    { name: "Toilet & Bathroom Cleaners", count: "", image: catToilet, bgColor: "#e3f2fd" },
    { name: "Hand Washes", count: "", image: catHandwash, bgColor: "#f3e5f5" },
    { name: "Auto Care", count: "", image: autocare, bgColor: "#f3e5f5" },
  ];

  return (
    <section className="category-section">
      <div className="bg-shape"></div>

      <div className="container">
        <div className="category-header">
          <span className="mini-title">OUR COLLECTIONS</span>
          <h2 className="category-title">
            Shop by <span className="green-text">Category</span>
          </h2>
          <p className="category-subtitle">
            Explore our wide range of eco-friendly and organic cleaning essentials.
          </p>
        </div>

        {/* ✅ single line row */}
        <div className="categories-row" role="list">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="category-item"
              style={{ "--delay": `${index * 0.08}s` }}
              role="listitem"
            >
              <div className="category-card-wrapper">
                <div className="category-bubble" style={{ backgroundColor: cat.bgColor }}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="cat-img"
                    loading="lazy"
                  />
                  <div className="pulse-ring"></div>
                </div>

                <div className="cat-info">
                  <h3 className="cat-name">{cat.name}</h3>
                  <div className="cat-divider"></div>
                  <p className="cat-count">{cat.count}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ removed scroll hint */}
        {/* <div className="scroll-hint">Swipe to see more →</div> */}
      </div>
    </section>
  );
}
