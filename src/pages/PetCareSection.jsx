import React from "react";
import "./PetCareSection.css";

import boxShape from "../assets/boxshape.png";

// top logos
import logo1 from "../assets/product1.png";
import logo2 from "../assets/product2.png";
import logo3 from "../assets/product3.png";

// 4 bottom items (separate images)
import p1 from "../assets/fs1.png";
import p2 from "../assets/fs2.png";
import p3 from "../assets/fs3.png";
import p4 from "../assets/fs4.png";

export default function PetCareSection() {
  const cards = [
    {
      id: 1,
      theme: "peach",
      logo: logo1,
      title: "Floor & Home Cleaners",
      delivery: "Delivery by 6:15am",
      offer: "₹50 off Floor Care",
      icons: [p1, p2, p3, p4],
    },
    {
      id: 2,
      theme: "green",
      logo: logo2,
      title: "Laundry & Fabric Care",
      delivery: "Delivery by 6:15am",
      offer: "₹50 off Laundry Care",
      icons: [p2, p3, p4, p1],
    },
    {
      id: 3,
      theme: "blue",
      logo: logo3,
      title: "Dish & Kitchen Care",
      delivery: "Delivery by 6:15am",
      offer: "₹50 off Kitchen Care",
      icons: [p3, p4, p1, p2],
    },
  ];

  return (
    <section className="pet-section">
      {/* ✅ Heading */}
      <div className="sb-header">
        <p className="sb-kicker">SHOP BY SOLUTION</p>
        <h2 className="sb-title">Choose the right care for every corner of your home</h2>
        <p className="sb-subtitle">
          Explore essentials for floors, fabrics, kitchen & more — made for daily use.
        </p>
      </div>

      <div className="shopcards-grid">
        {cards.map((c) => (
          <div key={c.id} className={`shape-card ${c.theme}`}>
            {/* ✅ ENTIRE CARD SHAPE IMAGE */}
            <div
              className="shape-card-bg"
              style={{ backgroundImage: `url(${boxShape})` }}
              aria-hidden="true"
            />

            {/* ✅ CONTENT ON TOP */}
            <div className="shape-card-content">
              <div className="shape-logoRing">
                <img src={c.logo} alt="logo" />
              </div>

              <h3 className="shape-title">{c.title}</h3>
              <p className="shape-sub">{c.delivery}</p>

              <div className="shape-offer">{c.offer}</div>

              <div className="shape-icons">
                {c.icons.map((img, idx) => (
                  <div key={idx} className="shape-icon">
                    <img src={img} alt={`item-${idx}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
