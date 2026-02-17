import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./ProductSection.css";

// Images
import productImg1 from "../assets/fs1.png";
import productImg2 from "../assets/fs3.png";
import productImg3 from "../assets/fs2.png";
import productImg4 from "../assets/fs7.png";
import productImg5 from "../assets/fs8.png";
import productImg6 from "../assets/fs9.png";

export default function ProductSection() {
  const products = [
    {
      id: 1,
      img: productImg1,
      name: "Bathroom Bliss, Bathroom floor cleaning liquid - 500 ML",
      description: "Bathroom Floor Cleaning Liquid",
      price: "₹210.00",
      originalPrice: "₹229.00",
    },
    {
      id: 2,
      img: productImg2,
      name: "Dish Revive, Dish washing liquid",
      description: "Dishwashing Gel",
      price: "₹139.00",
      originalPrice: "₹239.00",
    },
    {
      id: 3,
      img: productImg3,
      name: "Fabric Fluff, Fabric Conditioning Liquid",
      description: "Fabric Conditioning Liquid",
      price: "₹350.00",
      originalPrice: "₹550.00",
    },
    {
      id: 4,
      img: productImg4,
      name: "Floor Spark, Floor cleaning liquid - Lavender",
      description: "Floor Cleaning Liquid - Lavender",
      price: "₹199.00",
      originalPrice: "₹629.00",
    },
    {
      id: 5,
      img: productImg5,
      name: "Floor Spark, Floor cleaning liquid - Mandarin Zest",
      description: "Floor Cleaning Liquid - Sandal Cinnamon",
      price: "₹199.00",
      originalPrice: "₹629.00",
    },
    {
      id: 6,
      img: productImg6,
      name: "Floor Spark, Floor cleaning liquid - Sandal Cinnamon",
      description: "Glass Cleaning Liquid",
      price: "₹350.00",
      originalPrice: "₹450.00",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 650,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4200,
    pauseOnHover: true,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1, arrows: false } },
    ],
  };

  const parsePrice = (v) => {
    try {
      return Number(String(v).replace(/[^\d.]/g, "")) || 0;
    } catch (e) {
      return 0;
    }
  };

  return (
    <section className="ps-section">
      <div className="ps-container">
        <div className="ps-head">
          <span className="ps-pill">ECO • NON-TOXIC • POWERFUL</span>
          <h2 className="ps-title">Our Premium Cleaning Products</h2>
          <p className="ps-subtitle">
            High-performance formulas that keep your home fresh, safe, and shining.
          </p>
        </div>

        <div className="ps-sliderWrap">
          <Slider {...settings}>
            {products.map((p) => {
              const mrp = parsePrice(p.originalPrice);
              const sp = parsePrice(p.price);
              const discount = mrp > 0 ? Math.round(((mrp - sp) / mrp) * 100) : 0;

              return (
                <div key={p.id} className="ps-slide">
                  <article className="ps-card">
                    <div className="ps-media">
                     

                      <div className="ps-imageStage">
                        <img
                          src={p.img}
                          alt={p.name}
                          className="ps-img"
                          loading="lazy"
                        />
                      </div>

                      {/* ✅ Premium floating action bar */}
                      <div className="ps-actions">
                        <button className="ps-iconBtn" title="Wishlist" type="button">
                          ♡
                        </button>
                        <button className="ps-iconBtn" title="Quick View" type="button">
                          👁
                        </button>
                        <button className="ps-cartBtn" type="button">
                          Add to Cart
                        </button>
                      </div>
                    </div>

                    <div className="ps-body">
                      <h3 className="ps-name">{p.name}</h3>
                      <p className="ps-desc">{p.description}</p>

                      <div className="ps-priceRow">
                        <span className="ps-price">{p.price}</span>
                        <span className="ps-mrp">{p.originalPrice}</span>
                      </div>

                      <div className="ps-metaRow">
                        <span className="ps-stars">★★★★★</span>
                        <span className="ps-reviews">(42 reviews)</span>
                      </div>

                      <button className="ps-cta" type="button">
                        Shop Now →
                      </button>
                    </div>
                  </article>
                </div>
              );
            })}
          </Slider>
        </div>

        <div className="ps-footerCta">
          <button className="ps-viewAll" type="button">
            View All Products →
          </button>
        </div>
      </div>
    </section>
  );
}

/* ✅ Modern arrow style */
function NextArrow(props) {
  const { onClick } = props;
  return (
    <button className="ps-arrow ps-next" onClick={onClick} type="button" aria-label="Next">
      →
    </button>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <button className="ps-arrow ps-prev" onClick={onClick} type="button" aria-label="Previous">
      ←
    </button>
  );
}
