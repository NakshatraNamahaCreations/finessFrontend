// src/pages/TermsAndConditions.jsx
import React, { useMemo } from "react";
import "./TermsAndConditions.css";
import {
  FaGavel,
  FaGlobe,
  FaUserShield,
  FaShoppingBag,
  FaCreditCard,
  FaTruck,
  FaSyncAlt,
  FaEnvelope,
  FaLock,
  FaCopyright,
  FaExclamationTriangle,
  FaBalanceScale,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

export default function TermsAndConditions() {
  const effectiveDate = "02/08/2025";

  const sections = useMemo(
    () => [
      {
        id: "intro",
        title: "Terms & Conditions",
        icon: <FaGavel />,
        content: (
          <>
            <p className="tcText">
              <b>Effective Date:</b> {effectiveDate}
            </p>
            <p className="tcText">
              Welcome to <b>www.finesseessentials.co</b> (“Website”), operated by{" "}
              <b>Finesse Essentials Co.</b>.
              <br />
              By using our website, placing an order, or interacting with any of our services, you
              agree to the following terms and conditions.
            </p>
            <p className="tcText tcMuted">Please read them carefully before proceeding.</p>
          </>
        ),
      },
      {
        id: "use",
        title: "1. Use of the Website",
        icon: <FaGlobe />,
        bullets: [
          "You are at least 18 years of age or using the site under adult supervision",
          "You will not misuse or disrupt the website, attempt hacking, or violate any laws",
          "You are responsible for maintaining confidentiality of your account and password",
        ],
      },
      {
        id: "orders",
        title: "2. Product Orders",
        icon: <FaShoppingBag />,
        bullets: [
          "All products are sold subject to availability",
          "We reserve the right to limit quantities or refuse any order at our discretion",
          "Product descriptions, pricing, and images are accurate to the best of our knowledge, but minor variations may occur due to screen/device settings",
          "We may cancel or refund orders if an error or issue is identified",
        ],
      },
      {
        id: "payments",
        title: "3. Pricing & Payments",
        icon: <FaCreditCard />,
        bullets: [
          "All prices are listed in INR (₹) and include applicable taxes unless stated otherwise",
          "Payments can be made via UPI, credit/debit card, net banking, or COD (where available)",
          "We do not store or have access to your full payment details; all transactions are processed securely via third-party payment gateways",
        ],
      },
      {
        id: "shipping",
        title: "4. Shipping & Delivery",
        icon: <FaTruck />,
        bullets: [
          "Orders are shipped within 24–48 hours (excluding Sundays/public holidays)",
          "Delivery timelines vary by location (3–10 business days)",
          "You agree to provide accurate delivery information. Undelivered packages due to incorrect addresses may incur additional fees",
          "For full details, refer to our Shipping & Returns Policy.",
        ],
      },
      {
        id: "returns",
        title: "5. Returns & Replacements",
        icon: <FaSyncAlt />,
        bullets: [
          "We do not accept returns for opened or used products unless they are defective or damaged",
          "Damaged or incorrect items must be reported within 3 days of delivery",
          "Refunds or replacements are processed after case verification",
          "Refer to our full Returns Policy for more information.",
        ],
      },
      {
        id: "communication",
        title: "6. Communication",
        icon: <FaEnvelope />,
        bullets: [
          "Order and shipping updates via email/SMS/WhatsApp",
          "Occasional promotional emails (you may unsubscribe anytime)",
        ],
      },
      {
        id: "privacy",
        title: "7. Privacy",
        icon: <FaLock />,
        content: (
          <p className="tcText">
            We respect your privacy. All personal information is handled according to our{" "}
            <b>Privacy Policy</b>, which outlines how we collect, use, and protect your data.
          </p>
        ),
      },
      {
        id: "ip",
        title: "8. Intellectual Property",
        icon: <FaCopyright />,
        content: (
          <p className="tcText">
            All content on this website — including product names, logos, text, images, and design —
            is the property of <b>Finesse Essentials Co.</b> and protected by applicable intellectual
            property laws. Reproduction or use without written consent is prohibited.
          </p>
        ),
      },
      {
        id: "liability",
        title: "9. Limitation of Liability",
        icon: <FaExclamationTriangle />,
        bullets: [
          "Any indirect, incidental, or consequential damages arising from product use",
          "Delay or failure in performance due to circumstances beyond our control (e.g., natural disasters, courier disruptions)",
        ],
      },
      {
        id: "law",
        title: "10. Governing Law",
        icon: <FaBalanceScale />,
        content: (
          <p className="tcText">
            These Terms shall be governed by the laws of India. All disputes shall be subject to the
            exclusive jurisdiction of the courts of <b>Mysore-570020</b>, India.
          </p>
        ),
      },
      {
        id: "contact",
        title: "Contact Us",
        icon: <FaUserShield />,
        content: (
          <>
            <p className="tcText">
              If you have any questions about these terms, feel free to reach us at:
            </p>

            <div className="tcContactGrid">
              <a className="tcContactCard" href="mailto:info@finesseessentials.co">
                <div className="tcContactIcon">
                  <FaEnvelope />
                </div>
                <div>
                  <div className="tcContactLabel">Email</div>
                  <div className="tcContactValue">info@finesseessentials.co</div>
                </div>
                <FaArrowRight className="tcGo" />
              </a>

              <a
                className="tcContactCard"
                href="https://wa.me/918904185704"
                target="_blank"
                rel="noreferrer"
              >
                <div className="tcContactIcon">
                  <FaWhatsapp />
                </div>
                <div>
                  <div className="tcContactLabel">WhatsApp</div>
                  <div className="tcContactValue">+91-8904185704</div>
                </div>
                <FaArrowRight className="tcGo" />
              </a>
            </div>

            <div className="tcBrandNote">
              <div className="tcBrandNoteIcon">
                <FaCheckCircle />
              </div>
              <div>
                <div className="tcBrandNoteTitle">Finesse Essentials Co.</div>
                <div className="tcBrandNoteText">
                  Preserving brilliance. With clarity, care, and fairness.
                </div>
              </div>
            </div>
          </>
        ),
      },
    ],
    []
  );

  const scrollTo = (id) => {
    try {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
      console.error("scrollTo error:", e);
    }
  };

  return (
    <div className="tcPage">
      {/* HERO */}
      <div className="tcHero">
        <div className="tcHeroInner">
          <div className="tcPill">
            <FaMapMarkerAlt /> Finesse Essentials Co. • India
          </div>
          <h1 className="tcHeroTitle">Terms & Conditions</h1>
          <p className="tcHeroSub">
            Clear, fair policies designed to protect you and ensure a smooth experience on
            finesseessentials.co.
          </p>
        </div>
        <div className="tcGlow" />
      </div>

      <div className="tcWrap">
        <div className="tcLayout">
          {/* MAIN */}
          <main className="tcMain">
            {sections.map((sec) => (
              <section className="tcCard" key={sec.id} id={sec.id}>
                <div className="tcCardHead">
                  <div className="tcIcon">{sec.icon}</div>
                  <div className="tcHeadText">
                    <div className="tcCardTitle">{sec.title}</div>
                  </div>
                </div>

                <div className="tcBody">
                  {sec.content ? sec.content : null}

                  {Array.isArray(sec.bullets) ? (
                    <ul className="tcList">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}
          </main>

          {/* SIDEBAR */}
          <aside className="tcSide">
            <div className="tcSideCard">
              <div className="tcSideTitle">On this page</div>
              <div className="tcSideSub">Jump to any section</div>

              <div className="tcNav">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="tcNavItem"
                    onClick={() => scrollTo(s.id)}
                  >
                    <span className="tcNavDot" />
                    <span className="tcNavText">{s.title}</span>
                  </button>
                ))}
              </div>

              <div className="tcMini">
                <div className="tcMiniRow">
                  <span className="tcMiniLabel">Effective Date</span>
                  <span className="tcMiniValue">{effectiveDate}</span>
                </div>
                <div className="tcMiniRow">
                  <span className="tcMiniLabel">Website</span>
                  <span className="tcMiniValue">finesseessentials.co</span>
                </div>
              </div>

              <div className="tcSideActions">
                <a className="tcBtn tcBtnMail" href="mailto:info@finesseessentials.co">
                  <FaEnvelope /> Email Support
                </a>
                <a
                  className="tcBtn tcBtnWa"
                  href="https://wa.me/918904185704"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp /> WhatsApp Us
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
