import React, { useMemo, useState } from "react";
import "./SpringCollection.css";

// Assets
import featuredBottle from "../assets/sss.png";
import prod1 from "../assets/fs1.png";
import prod2 from "../assets/fs2.png";
import prod3 from "../assets/fs3.png";
import prod4 from "../assets/fs7.png";
import prod5 from "../assets/fs8.png";
import prod6 from "../assets/fs9.png";

const SpringCollection = () => {
  const products = useMemo(
    () => [
      {
        id: 1,
        tag: "New",
        img: prod1,
        title: "Bathroom Bliss, Bathroom floor cleaning liquid - 500 ML",
        rating: 5,
        packs: [
          { size: "1 Liter", key: "1L", price: 210 },
          { size: "2 Liter", key: "2L", price: 399 },
          { size: "3 Liter", key: "3L", price: 549 },
        ],
        oldPrice: 240,
      },
      {
        id: 2,
        tag: "-15%",
        img: prod2,
        title: "Fabric Fluff, Fabric Conditioning Liquid",
        rating: 4,
        packs: [
          { size: "1 Liter", key: "1L", price: 350 },
          { size: "3 Liter", key: "3L", price: 490 },
          { size: "5 Liter", key: "5L", price: 550 },
        ],
        oldPrice: null,
      },
      {
        id: 3,
        tag: null,
        img: prod3,
        title: "Dish Revive, Dish washing liquid",
        rating: 5,
        packs: [
          { size: "200ML", key: "200ML", price: 89 },
          { size: "500ML", key: "500ML", price: 139 },
          { size: "1000ML", key: "1000ML", price: 189 },
        ],
        oldPrice: null,
      },
      {
        id: 4,
        tag: "Eco",
        img: prod4,
        title: "Floor Spark, Floor cleaning liquid - Lavender",
        rating: 5,
        packs: [
          { size: "1 Liter", key: "1L", price: 199 },
          { size: "3 Liter", key: "3L", price: 399 },
          { size: "5 Liter", key: "5L", price: 629 },
        ],
        oldPrice: null,
      },
      {
        id: 5,
        tag: null,
        img: prod5,
        title: "Floor Spark, Floor cleaning liquid - Mandarin Zest",
        rating: 4,
        packs: [
          { size: "1 Liter", key: "1L", price: 189 },
          { size: "3 Liter", key: "3L", price: 359 },
          { size: "5 Liter", key: "5L", price: 599 },
        ],
        oldPrice: null,
      },
      {
        id: 6,
        tag: "Hot",
        img: prod6,
        title: "Floor Spark, Floor cleaning liquid - Sandal Cinnamon",
        rating: 5,
        packs: [
          { size: "1 Liter", key: "1L", price: 199 },
          { size: "3 Liter", key: "3L", price: 429 },
          { size: "5 Liter", key: "5L", price: 629 },
        ],
        oldPrice: 799,
      },
    ],
    []
  );

  const [selectedPack, setSelectedPack] = useState(() => {
    const init = {};
    try {
      products.forEach((p) => (init[p.id] = p.packs?.[0]?.key || "1L"));
    } catch (e) {}
    return init;
  });

  const formatINR = (amount) => {
    try {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(Number(amount || 0));
    } catch (e) {
      return `₹${amount}`;
    }
  };

  const getActivePackObj = (p) => {
    try {
      const key = selectedPack[p.id] || p.packs?.[0]?.key;
      return p.packs.find((x) => x.key === key) || p.packs?.[0];
    } catch (e) {
      return p.packs?.[0];
    }
  };

  return (
    <section className="cleaning-section">
      <div className="section-header">
        <div className="header-left">
          <span className="badge-pill">NON-TOXIC FORMULAS</span>
          <h2 className="main-heading">Spring Cleaning Essentials</h2>
        </div>
        <button className="view-all">View All Products &rsaquo;</button>
      </div>

      <div className="main-layout">
        {/* LEFT SIDE */}
        <div className="product-column">
          <div className="triple-grid">
            {products.map((p) => {
              const active = getActivePackObj(p);
              const nowPrice = active?.price || 0;

              return (
                <div key={p.id} className="classic-card">
                  <div className="image-box">
                 
                    <img src={p.img} alt={p.title} />
                  </div>

                  <div className="card-info">
                    <div className="stars">
                      {"★".repeat(p.rating)}
                      {"☆".repeat(5 - p.rating)}
                    </div>

                    <h4 className="p-name">{p.title}</h4>

                    {/* ✅ Premium Dropdown */}
                    <div className="packSelectWrap">
                      <span className="packSelectLabel">Pack Size</span>

                      <div className="packSelectField">
                        <select
                          className="packSelect"
                          value={selectedPack[p.id]}
                          onChange={(e) => {
                            try {
                              setSelectedPack((prev) => ({
                                ...prev,
                                [p.id]: e.target.value,
                              }));
                            } catch (err) {}
                          }}
                        >
                          {p.packs.map((pk) => (
                            <option key={pk.key} value={pk.key}>
                              {pk.size} — {formatINR(pk.price)}
                            </option>
                          ))}
                        </select>

                        <span className="packChevron">▾</span>
                      </div>
                    </div>

                    {/* ✅ Price */}
                    <p className="price-tag">
                      <span className="now">{formatINR(nowPrice)}</span>
                      {p.oldPrice ? (
                        <span className="was">{formatINR(p.oldPrice)}</span>
                      ) : null}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="promo-column">
          <div className="aesthetic-banner">
            <div className="banner-top-content">
              <span className="label-mini">PLANT BASED</span>
              <h2 className="banner-h2">
                Powerful Botanical <br /> Cleaning
              </h2>
              {/* <button className="banner-btn">Shop Now</button> */}
            </div>

            <div className="banner-visuals">
              <div className="circle-bg"></div>

              <div className="dashed-lines">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <img
                src={featuredBottle}
                alt="Featured"
                className="hero-product-large"
              />

           
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpringCollection;
