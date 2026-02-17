import React, { useEffect, useMemo, useRef, useState } from "react";
import "./FinessePhilosophyBanner.css";

// ✅ Replace with your images
import leftImg from "../assets/banner-left.png";
import rightImg from "../assets/banner-right.png";

export default function FinessePhilosophyBanner({
  leftImage = leftImg,
  rightImage = rightImg,
  heading = "Do ordinary things with extraordinary care.",
  lines = [
    "We don’t claim to change the world with cleaning products.",
    "We just make the ones you use every day — feel better, work better, and look better.",
    "At Finesse Essentials Co., we bring thoughtful design, clean ingredients, and elevated performance together in one simple philosophy:",
  ],
  ctaText = "Explore Essentials",
  onCtaClick,
}) {
  const wrapRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [imgErr, setImgErr] = useState({ left: false, right: false });

  const safeLines = useMemo(() => {
    try {
      return Array.isArray(lines) ? lines.filter(Boolean) : [];
    } catch (e) {
      return [];
    }
  }, [lines]);

  useEffect(() => {
    try {
      if (!wrapRef.current) return;

      const obs = new IntersectionObserver(
        (entries) => {
          try {
            const entry = entries?.[0];
            if (entry?.isIntersecting) {
              setInView(true);
              obs.disconnect();
            }
          } catch (e) {
            setInView(true);
          }
        },
        { threshold: 0.25 }
      );

      obs.observe(wrapRef.current);

      return () => {
        try {
          obs.disconnect();
        } catch (e) {}
      };
    } catch (e) {
      setInView(true);
    }
  }, []);

  const handleCta = () => {
    try {
      if (typeof onCtaClick === "function") onCtaClick();
      else console.log("CTA clicked");
    } catch (e) {
      console.error("CTA error:", e);
    }
  };

  return (
    <section className="finesseBannerSection">
      {/* ✅ WRAPPER: overflow visible (so left image can go outside) */}
      <div ref={wrapRef} className={`finesseBannerWrap ${inView ? "isVisible" : ""}`}>
        {/* ✅ LEFT IMAGE: sibling of inner banner so it won't be clipped */}
        {!imgErr.left && (
          <img
            className="finesseImg finesseImgLeft"
            src={leftImage}
            alt="Delivery illustration"
            loading="lazy"
            onError={() => {
              try {
                setImgErr((p) => ({ ...p, left: true }));
              } catch (e) {}
            }}
          />
        )}

        {/* ✅ RIGHT IMAGE: also sibling (can stay inside visually) */}
        {!imgErr.right && (
          <img
            className="finesseImg finesseImgRight"
            src={rightImage}
            alt="Products"
            loading="lazy"
            onError={() => {
              try {
                setImgErr((p) => ({ ...p, right: true }));
              } catch (e) {}
            }}
          />
        )}

        {/* ✅ INNER BANNER: rounded + clipped background only */}
        <div className="finesseBannerInner">
          <div className="finesseContent">
            <h2 className="finesseHeading">{heading}</h2>

            <div className="finesseText">
              {safeLines.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>

            <div className="finesseActions">
              <button className="finesseBtn" onClick={handleCta} type="button">
                {ctaText} <span className="finesseArrow">→</span>
              </button>

              <div className="finesseHint">
                Clean ingredients • Thoughtful design • Elevated performance
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
