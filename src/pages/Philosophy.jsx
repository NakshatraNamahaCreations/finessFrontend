// src/pages/Philosophy.jsx
import React, { useMemo } from "react";
import "./Philosophy.css";
import {
  FaLeaf,
  FaGem,
  FaShieldAlt,
  FaSpa,
  FaRecycle,
  FaCheckCircle,
  FaQuoteLeft,
} from "react-icons/fa";

export default function Philosophy() {
  const guideCards = useMemo(
    () => [
      {
        no: "01",
        title: "Simplicity Done Well",
        icon: <FaGem />,
        text:
          "We don’t chase trends or overcomplicate our formulas. Instead, we focus on doing the basics — with unmatched care, precision, and purpose. Because brilliance doesn’t come from noise. It comes from nuance.",
      },
      {
        no: "02",
        title: "Clean Inside and Out",
        icon: <FaLeaf />,
        text:
          "From what goes into our bottles to what comes out of your cleaning ritual, we believe in purity with performance. Every formula is thoughtfully made using effective, plant-powered ingredients and always free from harsh toxins.",
      },
      {
        no: "03",
        title: "Functional Beauty",
        icon: <FaSpa />,
        text:
          "We believe that products should not only work well — they should also look and feel like they belong in your lifestyle. Every Finesse bottle is designed with aesthetics and usability in perfect balance.",
      },
      {
        no: "04",
        title: "Respect for Home and Planet",
        icon: <FaRecycle />,
        text:
          "We care for your spaces like they’re our own. Our products are skin-safe, surface-safe, pet-safe — and packaged responsibly with a growing commitment to sustainability.",
      },
      {
        no: "05",
        title: "Intentional Living",
        icon: <FaShieldAlt />,
        text:
          "We see cleaning not as a chore, but as a form of self-care — a quiet ritual of restoration that sets the tone for your day. When done right, it becomes a small act of peace and pride.",
      },
    ],
    []
  );

  return (
    <div className="phPage">
      {/* HERO */}
      <div className="phHero">
        <div className="phHeroInner">
          <div className="phPill">Finesse Essentials Co. • Our Philosophy</div>

          <h1 className="phTitle">Our Philosophy</h1>

          <p className="phSub">
            At Finesse Essentials Co., we believe that everyday living deserves more than ordinary
            products. It deserves intention. Elegance. And a quiet kind of excellence.
          </p>

          <div className="phHeroCards">
            <div className="phHeroCard">
              <div className="phHeroCardTitle">We’re not here to disrupt.</div>
              <div className="phHeroCardText">We’re here to refine.</div>
            </div>

            <div className="phHeroCard">
              <div className="phHeroCardTitle">Cleaning, elevated.</div>
              <div className="phHeroCardText">
                A mindful, beautiful, rewarding ritual — not a noisy chore.
              </div>
            </div>

            <div className="phHeroCard">
              <div className="phHeroCardTitle">Quiet excellence.</div>
              <div className="phHeroCardText">Simple things — done exceptionally well.</div>
            </div>
          </div>
        </div>

        <div className="phGlow" />
      </div>

      {/* CONTENT */}
      <div className="phWrap">
        <div className="phSectionHead">
          <div className="phSectionKicker">What Guides Us</div>
          <div className="phSectionTitle">Five principles behind every Finesse product</div>
          <div className="phSectionLine" />
        </div>

        <div className="phGrid">
          {guideCards.map((c) => (
            <div className="phCard" key={c.no}>
              <div className="phCardTop">
                <div className="phNum">{c.no}</div>
                <div className="phIcon">{c.icon}</div>
              </div>

              <div className="phCardTitle">{c.title}</div>
              <div className="phCardText">{c.text}</div>
            </div>
          ))}
        </div>

        {/* QUOTE / STATEMENT */}
        <div className="phStatement">
          <div className="phQuoteIcon">
            <FaQuoteLeft />
          </div>
          <div className="phStatementText">
            We’re not trying to be revolutionary. <br />
            We’re simply doing the ordinary — with extraordinary finesse.
          </div>
        </div>

        {/* BRAND NOTE */}
        <div className="phBrandNote">
          <div className="phBrandIcon">
            <FaCheckCircle />
          </div>
          <div>
            <div className="phBrandTitle">Finesse Essentials Co.</div>
            <div className="phBrandText">Preserving brilliance. One clean moment at a time.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
