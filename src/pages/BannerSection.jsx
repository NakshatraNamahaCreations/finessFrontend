import React, { useMemo } from "react";
import Slider from "react-slick";
import "./BannerSection.css";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import banner1 from "../assets/bsss1.jpg";
import banner2 from "../assets/bsss2.jpeg";
import banner3 from "../assets/bsss3.jpg";
import banner4 from "../assets/bsss4.jpg";

const BannerSection = () => {
  const settings = useMemo(
    () => ({
      dots: true,
      infinite: true,
      speed: 1000,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 5600,
      fade: true,
      cssEase: "ease-in-out",
      arrows: false,

      pauseOnHover: false,
      pauseOnFocus: false,
      pauseOnDotsHover: false,

      swipe: false,
      draggable: false,

      customPaging: () => <div className="thin-dot" />,
    }),
    []
  );

  const slides = [
    {
      id: 1,
      image: banner1,
      topLabel: "Everyday Floor Care",
      heading: "Thoughtful care for everyday floors.",
      desc: "Effortless floor care designed for everyday living.",
      btn: "Explore the collection",
    },
    {
      id: 2,
      image: banner2,
      topLabel: "Everyday Fabric Care",
      heading: "Care that treats your clothes well.",
      desc: "Gentle on fabrics, effective on stains. Made for everyday washing.",
      btn: "Explore the collection",
    },
    {
      id: 3,
      image: banner3,
      topLabel: "Everyday Dish Care",
      heading: "Because clean dishes matter.",
      desc: "Cuts through grease, designed for daily dishes.",
      btn: "Explore the collection",
    },
    {
      id: 4,
      image: banner4,
      topLabel: "Everyday Hand Care",
      heading: "Clean that feels easy.",
      desc: "Designed for frequent use, with everyday comfort in mind.",
      btn: "Explore the collection",
    },
  ];

  return (
    <section className="heroSlider">
      <Slider {...settings}>
        {slides.map((s) => (
          <div key={s.id} className="heroSlide">
            <div
              className="heroBg"
              style={{ backgroundImage: `url(${s.image})` }}
            >
              <div className="heroOverlay" />

              <div className="heroContentWrap">
                <div className="heroText">
                  <div className="heroPill">{s.topLabel}</div>
                  <h1 className="heroTitle">{s.heading}</h1>
                  <p className="heroDesc">{s.desc}</p>
                  <button className="heroBtn" type="button">
                    {s.btn}
                  </button>
                </div>
              </div>

              {/* ✅ Dots background strip so it’s always visible */}
              <div className="dots-strip" />
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default BannerSection;
