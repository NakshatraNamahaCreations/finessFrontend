// src/pages/ShippingAndReturn.jsx
import React, { useMemo, useState } from "react";
import "./ShippingAndReturn.css";
import {
  FaTruck,
  FaMapMarkedAlt,
  FaClock,
  FaRupeeSign,
  FaSearchLocation,
  FaSyncAlt,
  FaBan,
  FaExclamationTriangle,
  FaEnvelope,
  FaWhatsapp,
  FaShieldAlt,
  FaCheckCircle,
  FaChevronDown,
} from "react-icons/fa";

export default function ShippingAndReturn() {
  const [open, setOpen] = useState("ship-where"); // default opened

  const sections = useMemo(
    () => [
      {
        id: "shipping",
        title: "📦 Shipping Policy",
        subtitle: "Fast, reliable delivery across India with trusted courier partners.",
        icon: <FaTruck />,
        items: [
          {
            id: "ship-where",
            q: "Where do you ship?",
            a: "We currently ship across India to most pin codes via trusted courier partners.",
            icon: <FaMapMarkedAlt />,
          },
          {
            id: "ship-time",
            q: "How long will it take to receive my order?",
            a: (
              <>
                <div className="srText">
                  Orders are typically processed within <b>24–48 hours</b>. Delivery timelines vary by
                  location:
                </div>
                <ul className="srList">
                  <li>
                    <b>Metro cities:</b> 3–5 business days
                  </li>
                  <li>
                    <b>Other regions:</b> 5–7 business days
                  </li>
                  <li>
                    <b>Remote locations:</b> 7–10 business days
                  </li>
                </ul>
              </>
            ),
            icon: <FaClock />,
          },
          {
            id: "ship-fee",
            q: "How much is the shipping fee?",
            a: (
              <>
                <ul className="srList">
                  <li>
                    <b>Free shipping</b> on all prepaid orders above <b>₹499</b>
                  </li>
                  <li>
                    A nominal shipping fee of <b>₹49</b> may apply to orders below <b>₹499</b>
                  </li>
                  <li>COD charges, if applicable, will be shown at checkout</li>
                </ul>
              </>
            ),
            icon: <FaRupeeSign />,
          },
          {
            id: "ship-track",
            q: "How can I track my order?",
            a: "Once your order is shipped, you'll receive a tracking link via email and SMS. You can also track it from your account dashboard.",
            icon: <FaSearchLocation />,
          },
        ],
      },
      {
        id: "returns",
        title: "🔄 Returns & Replacements",
        subtitle: "If something doesn’t arrive as expected, we’ll make it right.",
        icon: <FaSyncAlt />,
        items: [
          {
            id: "return-allowed",
            q: "Can I return a product?",
            a: "We do not accept returns for used or opened products due to hygiene and safety reasons.",
            icon: <FaBan />,
          },
          {
            id: "return-damaged",
            q: "What if I receive a damaged or incorrect item?",
            a: (
              <>
                <div className="srText">
                  In the rare event that your order arrives damaged, leaking, or incorrect, we’ll happily
                  replace or refund it.
                </div>
                <div className="srText" style={{ marginTop: 8 }}>
                  Please contact us within <b>3 days</b> of delivery with:
                </div>
                <ul className="srList">
                  <li>Your order number</li>
                  <li>A clear photo of the product and packaging</li>
                </ul>
              </>
            ),
            icon: <FaExclamationTriangle />,
          },
          {
            id: "return-request",
            q: "How do I request a replacement or refund?",
            a: (
              <>
                <div className="srText">
                  Email us at <b>info@finesseessentials.co</b> or WhatsApp us at{" "}
                  <b>+91-8904185704</b>, and our team will guide you through the process.
                </div>
              </>
            ),
            icon: <FaEnvelope />,
          },
          {
            id: "return-process",
            q: "How long will it take to process a replacement or refund?",
            a: "Once verified, replacements are shipped within 2–3 business days. Refunds (if applicable) will be processed within 5–7 business days to your original payment method.",
            icon: <FaClock />,
          },
        ],
      },
    ],
    []
  );

  const promise = useMemo(
    () => ({
      title: "🤝 Our Promise",
      text:
        "We’re committed to your satisfaction. Every Finesse product is packed with care, and if we ever fall short, we’ll make it right — no drama, no hassle.",
      points: [
        "Carefully packed, quality-checked dispatch",
        "Quick support for damaged/leaking items",
        "Clear timelines and transparent updates",
      ],
    }),
    []
  );

  const toggle = (id) => {
    try {
      setOpen((prev) => (prev === id ? null : id));
    } catch (e) {
      console.error("toggle error:", e);
    }
  };

  return (
    <div className="srPage">
      {/* HERO */}
      <div className="srHero">
        <div className="srHeroInner">
          <div className="srHeroBadge">
            <FaShieldAlt className="srHeroBadgeIcon" />
            Shipping • Returns • Replacements
          </div>

          <h1 className="srTitle">Shipping & Return Policy</h1>
          <p className="srSubtitle">
            Simple, transparent, and designed for peace of mind — so you can shop with confidence.
          </p>

          <div className="srQuickGrid">
            <div className="srQuickCard">
              <div className="srQuickIcon">
                <FaTruck />
              </div>
              <div>
                <div className="srQuickTitle">Pan-India Delivery</div>
                <div className="srQuickText">Most pin codes covered via trusted couriers</div>
              </div>
            </div>

            <div className="srQuickCard">
              <div className="srQuickIcon">
                <FaClock />
              </div>
              <div>
                <div className="srQuickTitle">Fast Processing</div>
                <div className="srQuickText">Orders processed within 24–48 hours</div>
              </div>
            </div>

            <div className="srQuickCard">
              <div className="srQuickIcon">
                <FaRupeeSign />
              </div>
              <div>
                <div className="srQuickTitle">Free Shipping ₹499+</div>
                <div className="srQuickText">₹49 below ₹499 (COD shown at checkout)</div>
              </div>
            </div>
          </div>
        </div>

        <div className="srHeroGlow" />
      </div>

      {/* CONTENT */}
      <div className="srContainer">
        <div className="srLayout">
          {/* LEFT: Sections + Accordions */}
          <div className="srLeft">
            {sections.map((sec) => (
              <div className="srSectionCard" key={sec.id}>
                <div className="srSectionHead">
                  <div className="srSectionIcon">{sec.icon}</div>
                  <div>
                    <div className="srSectionTitle">{sec.title}</div>
                    <div className="srSectionSub">{sec.subtitle}</div>
                  </div>
                </div>

                <div className="srFaq">
                  {sec.items.map((it) => {
                    const isOpen = open === it.id;
                    return (
                      <div className={`srFaqItem ${isOpen ? "open" : ""}`} key={it.id}>
                        <button
                          className="srFaqQ"
                          type="button"
                          onClick={() => toggle(it.id)}
                          aria-expanded={isOpen ? "true" : "false"}
                        >
                          <span className="srFaqQLeft">
                            <span className="srFaqQIcon">{it.icon}</span>
                            <span className="srFaqQText">{it.q}</span>
                          </span>
                          <FaChevronDown className={`srFaqChev ${isOpen ? "rot" : ""}`} />
                        </button>

                        <div className="srFaqA" style={{ display: isOpen ? "block" : "none" }}>
                          {typeof it.a === "string" ? <div className="srText">{it.a}</div> : it.a}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Promise */}
            <div className="srPromise">
              <div className="srPromiseTop">
                <div className="srPromiseIcon">
                  <FaCheckCircle />
                </div>
                <div>
                  <div className="srPromiseTitle">{promise.title}</div>
                  <div className="srPromiseText">{promise.text}</div>
                </div>
              </div>

              <div className="srPromisePoints">
                {promise.points.map((p, idx) => (
                  <div className="srPromisePoint" key={idx}>
                    <span className="srDotOk" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Help box */}
          <aside className="srRight">
            <div className="srHelpCard">
              <div className="srHelpTop">
                <div className="srHelpTitle">Need Help?</div>
                <div className="srHelpSub">
                  If your order is damaged/leaking or incorrect, contact us within <b>3 days</b>.
                </div>
              </div>

              <div className="srHelpBox">
                <div className="srHelpLine">
                  <span className="srHelpLabel">Email</span>
                  <a className="srHelpValue" href="mailto:info@finesseessentials.co">
                    info@finesseessentials.co
                  </a>
                </div>

                <div className="srHelpLine">
                  <span className="srHelpLabel">WhatsApp</span>
                  <a className="srHelpValue" href="https://wa.me/918904185704" target="_blank" rel="noreferrer">
                    +91-8904185704
                  </a>
                </div>
              </div>

              <div className="srHelpActions">
                <a className="srBtn srBtnMail" href="mailto:info@finesseessentials.co">
                  <FaEnvelope /> Email Support
                </a>
                <a className="srBtn srBtnWa" href="https://wa.me/918904185704" target="_blank" rel="noreferrer">
                  <FaWhatsapp /> WhatsApp Us
                </a>
              </div>

              <div className="srMiniNote">
                Tip: Keep your order number handy and share clear product + packaging photos for quicker resolution.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
