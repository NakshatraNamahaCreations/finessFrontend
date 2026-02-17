// src/pages/AboutFinesse.jsx
import React from "react";
import {
  FaLeaf,
  FaShieldAlt,
  FaRecycle,
  FaFeatherAlt,
  FaVial,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";
import "./AboutFinesse.css";

export default function AboutFinesse() {
  const values = [
    {
      icon: <FaLeaf />,
      title: "Plant-based Performance",
      desc: "Clean formulations that work hard, without harshness.",
    },
    {
      icon: <FaVial />,
      title: "Engineered Formulas",
      desc: "Tested for real-life results—floors, fabrics, kitchens, autos.",
    },
    {
      icon: <FaFeatherAlt />,
      title: "Calming Fragrances",
      desc: "Balanced fragrance profiles that feel premium, never overpowering.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Family & Pet Safe",
      desc: "Cruelty-free, conscious care for modern Indian homes.",
    },
    {
      icon: <FaRecycle />,
      title: "Better By Design",
      desc: "Minimal, functional packaging—beautiful on your shelf.",
    },
    {
      icon: <FaCheckCircle />,
      title: "No-Nonsense Quality",
      desc: "No fluff. No false claims. Just refined, reliable essentials.",
    },
  ];

  const principles = [
    "Precision in formulation",
    "Honesty in labeling",
    "Intention in design",
    "No phosphates or chlorine",
    "Conscious, effective care",
  ];

  return (
    <section className="af-page">
      {/* TOP NAV (light, premium) */}
      <div className="af-topbar">
        <div className="af-shell af-topbarInner">
          <a className="af-brand" href="/">
            <span className="af-brandDot" aria-hidden="true" />
            Finesse Essentials Co.
          </a>

          <nav className="af-nav">
            <a href="/products">Shop</a>
            <a className="active" href="/about">
              About
            </a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </div>

      {/* HERO */}
      <header className="af-hero">
        <div className="af-heroGlow" aria-hidden="true" />
        <div className="af-heroNoise" aria-hidden="true" />

        <div className="af-shell af-heroInner">
          <span className="af-eyebrow">About Finesse Essentials Co.</span>

          <h1 className="af-title">
            Quiet Excellence,
            <br />
            Crafted Into Everyday Care
          </h1>

          <p className="af-intro">
            We believe true brilliance lies in doing simple things — beautifully,
            precisely, and consistently.
          </p>

          <div className="af-heroStats">
            <div className="af-stat">
              <span className="af-statNum">Plant-based</span>
              <span className="af-statLbl">performance-driven</span>
            </div>
            <div className="af-stat">
              <span className="af-statNum">Cruelty-free</span>
              <span className="af-statLbl">family &amp; pet safe</span>
            </div>
            <div className="af-stat">
              <span className="af-statNum">Made in India</span>
              <span className="af-statLbl">global sensibilities</span>
            </div>
          </div>

          <div className="af-heroCtas">
            <a className="af-btn af-btnPrimary" href="/products">
              Explore Products <FaArrowRight className="af-btnIcon" />
            </a>
            <a className="af-btn af-btnGhost" href="/contact">
              Contact Us
            </a>
          </div>

          {/* nice divider */}
          <div className="af-divider" aria-hidden="true" />
        </div>
      </header>

      {/* STORY */}
      <section className="af-shell af-section">
        <div className="af-grid2">
          <div className="af-card af-cardSoft">
            <div className="af-cardHeader">
              <span className="af-chip">Our Philosophy</span>
              <span className="af-chipSub">Refined essentials</span>
            </div>

            <h2 className="af-h2">Our Philosophy</h2>

            <p className="af-text">
              At <strong>Finesse Essentials Co.</strong>, we don’t claim to
              reinvent the wheel. We’re not here to shock you with radical
              breakthroughs or overpromise with empty buzzwords.
            </p>
            <p className="af-text">
              We are a modern home and auto care brand built for those who
              appreciate quiet excellence — the kind you feel in the gentle
              gleam of a clean floor, the soft scent of freshly laundered fabric,
              or the subtle joy of a perfectly clear windshield.
            </p>

            <div className="af-kpiRow">
              <div className="af-kpi">
                <div className="af-kpiNum">Clean</div>
                <div className="af-kpiLbl">formulations</div>
              </div>
              <div className="af-kpi">
                <div className="af-kpiNum">Premium</div>
                <div className="af-kpiLbl">aesthetic</div>
              </div>
              <div className="af-kpi">
                <div className="af-kpiNum">Reliable</div>
                <div className="af-kpiLbl">performance</div>
              </div>
            </div>
          </div>

          <div className="af-card af-cardDark">
            <div className="af-quoteMark" aria-hidden="true">
              “
            </div>

            <p className="af-quote">
              Nothing loud. Nothing gimmicky.
              <span>Just refined routines, elevated.</span>
            </p>

            <div className="af-miniList">
              <div className="af-miniItem">
                <span className="af-miniDot" />
                Minimal choices, maximum quality
              </div>
              <div className="af-miniItem">
                <span className="af-miniDot" />
                Premium aesthetics, practical performance
              </div>
              <div className="af-miniItem">
                <span className="af-miniDot" />
                Calm, clean, consistent results
              </div>
            </div>

            <div className="af-darkCta">
              <a className="af-darkLink" href="/products">
                Shop the essentials <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="af-band">
        <div className="af-shell af-section">
          <div className="af-sectionHead">
            <h2 className="af-h2">What We Believe In</h2>
            <p className="af-sub">
              Curated essentials that work better, feel better, and look better.
            </p>
          </div>

          <div className="af-cards">
            {values.map((v, idx) => (
              <div key={idx} className="af-valueCard">
                <div className="af-iconWrap">
                  <div className="af-icon">{v.icon}</div>
                  <span className="af-iconGlow" aria-hidden="true" />
                </div>
                <h3 className="af-h3">{v.title}</h3>
                <p className="af-textSmall">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CRAFT */}
      <section className="af-shell af-section">
        <div className="af-craft">
          <div className="af-craftLeft">
            <h2 className="af-h2">Craftsmanship Behind Every Bottle</h2>
            <p className="af-text">
              We don’t mass-produce mediocrity. Every product is engineered with
              care, obsessively tested for real-life performance, and finished
              with a visual finesse that complements your lifestyle.
            </p>

            <div className="af-pillRow">
              {principles.map((p, i) => (
                <span key={i} className="af-pill">
                  {p}
                </span>
              ))}
            </div>

            <p className="af-text af-muted">
              No fluff. No false claims. Just elevated functionality delivered
              beautifully.
            </p>

            <div className="af-inlineCtas">
              <a className="af-btn af-btnPrimary af-btnSmall" href="/products">
                Explore Products <FaArrowRight className="af-btnIcon" />
              </a>
              <a className="af-btn af-btnGhost af-btnSmall" href="/contact">
                Talk to us
              </a>
            </div>
          </div>

          <div className="af-craftRight">
            <div className="af-badgeCard">
              <div className="af-badgeTop">
                <span className="af-badgeTitle">Clean With Purpose</span>
                <span className="af-badgeChip">Daily Rituals</span>
              </div>

              <p className="af-textSmall af-badgeText">
                Cleaning isn’t just about removing dirt — it’s about restoring
                clarity, preserving beauty, and creating space for life to
                thrive.
              </p>

              <div className="af-checks">
                <div className="af-check">
                  <FaCheckCircle className="af-checkIcon" />
                  Restores clarity &amp; calm
                </div>
                <div className="af-check">
                  <FaCheckCircle className="af-checkIcon" />
                  Preserves finishes &amp; shine
                </div>
                <div className="af-check">
                  <FaCheckCircle className="af-checkIcon" />
                  Respects home &amp; environment
                </div>
              </div>

              <div className="af-badgeDivider" aria-hidden="true" />

              <div className="af-badgeMini">
                <div className="af-badgeMiniItem">
                  <span className="af-miniDot" />
                  No phosphates or chlorine
                </div>
                <div className="af-badgeMiniItem">
                  <span className="af-miniDot" />
                  Designed for modern homes
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MADE IN INDIA */}
      <section className="af-shell af-section">
        <div className="af-made">
          <div className="af-madeInner">
            <h2 className="af-h2 af-madeTitle">
              Made in India. <span>Inspired by the World.</span>
            </h2>
            <p className="af-text af-madeText">
              Proudly crafted in India, every Finesse product blends global
              sensibilities with local relevance — clean formulations,
              recyclable packaging, and uncompromising quality.
            </p>
            <p className="af-text af-muted af-madeText">
              No phosphates. No chlorine. No harsh chemicals. Just conscious
              care that respects your home and the environment.
            </p>

            <div className="af-madeCtas">
              <a className="af-btn af-btnPrimary af-btnSmall" href="/products">
                Shop Now <FaArrowRight className="af-btnIcon" />
              </a>
              <a className="af-btn af-btnGhost af-btnSmall" href="/contact">
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="af-footer">
        <div className="af-shell af-footerInner">
          <div>
            <h3 className="af-footerBrand">Finesse Essentials Co.</h3>
            <p className="af-footerTag">Preserving brilliance.</p>
          </div>

          <div className="af-footerLinks">
            <a href="/products">Shop</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
