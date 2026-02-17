import React, { useMemo, useState } from "react";
import "./FaqFinesse.css";

export default function FaqFinesse() {
  const faqs = useMemo(
    () => [
      {
        icon: "🧼",
        q: "Are your products safe for kids and pets?",
        a: "Yes. All Finesse products are made with skin-safe, non-toxic ingredients and are free from harsh chemicals like phosphates, chlorine, and parabens — making them safe for daily use in homes with children and pets.",
      },
      {
        icon: "🌿",
        q: "Are your products plant-based or eco-friendly?",
        a: "Absolutely. Our formulations are powered by effective plant-derived ingredients and packed in recyclable PET bottles. We strive for minimal environmental impact without compromising on performance.",
      },
      {
        icon: "🧪",
        q: "Are Finesse products dermatologically tested?",
        a: "Yes, all applicable products — like our hand wash and dish wash — are dermatologically tested to ensure they are gentle on skin, even with regular use.",
      },
      {
        icon: "🚫",
        q: "Do your products contain harmful chemicals?",
        a: "No. Finesse products are free from phosphates, chlorine, ammonia, and other harsh additives. We believe in clean ingredients and honest labels.",
      },
      {
        icon: "🧴",
        q: "Can I use your floor cleaner on wooden or marble surfaces?",
        a: "Yes. Our Floor Spark is formulated to be safe on tiles, marble, granite, laminate, and wooden flooring. Just follow the dilution instructions for best results.",
      },
      {
        icon: "🚗",
        q: "Is your car shampoo safe for all car surfaces?",
        a: "Yes. Torque Tidy, our car shampoo, is safe for use on all paint types, chrome, plastic, and glass. It gently lifts dirt without stripping wax or damaging the finish.",
      },
      {
        icon: "🛒",
        q: "Where can I buy Finesse Essentials products?",
        a: "You can shop directly from our official website. We’ll also be available soon on major platforms like Amazon and Flipkart.",
      },
      {
        icon: "📦",
        q: "Do you offer Cash on Delivery (COD)?",
        a: "Yes, we offer COD for most pin codes in India. You can check availability at checkout.",
      },
      {
        icon: "🔄",
        q: "What is your return or replacement policy?",
        a: "If your product arrives damaged or defective, we’ll replace it at no extra cost. Just contact us within 3 days of delivery with a photo and order number. We currently do not accept returns for opened products unless there’s a quality issue.",
      },
      {
        icon: "📧",
        q: "How do I contact customer care?",
        a: "You can reach us via email at info@finesseessentials.co or WhatsApp us at +91-8904185704. Support Hours: Mon–Sat, 10 AM to 8 PM IST.",
      },
    ],
    []
  );

  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    try {
      const q = query.trim().toLowerCase();
      if (!q) return faqs;
      return faqs.filter(
        (x) =>
          x.q.toLowerCase().includes(q) || x.a.toLowerCase().includes(q)
      );
    } catch (e) {
      return faqs;
    }
  }, [faqs, query]);

  const toggle = (idx) => {
    try {
      setOpenIndex((prev) => (prev === idx ? -1 : idx));
    } catch (e) {}
  };

  return (
    <section className="fxfaq">
      {/* Hero */}
      <div className="fxfaq-hero">
        <div className="fxfaq-heroInner">
          <div className="fxfaq-badge">FAQ</div>
          <h1 className="fxfaq-title">Frequently Asked Questions</h1>
          <p className="fxfaq-sub">
            Quick answers about safety, ingredients, usage, ordering and support.
          </p>

          <div className="fxfaq-searchWrap">
            <span className="fxfaq-searchIcon">⌕</span>
            <input
              className="fxfaq-search"
              value={query}
              onChange={(e) => {
                try {
                  setQuery(e.target.value);
                  setOpenIndex(-1);
                } catch (err) {}
              }}
              placeholder="Search questions… (ex: pets, COD, return)"
            />
            {query ? (
              <button
                className="fxfaq-clear"
                type="button"
                onClick={() => {
                  try {
                    setQuery("");
                    setOpenIndex(0);
                  } catch (e) {}
                }}
              >
                Clear
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="fxfaq-wrap">
        <div className="fxfaq-grid">
          {/* Left info card */}
          <aside className="fxfaq-side">
            <div className="fxfaq-sideCard">
              <div className="fxfaq-sideTop">
                <div className="fxfaq-sideTitle">Need help?</div>
                <div className="fxfaq-sideDesc">
                  If you still have questions, reach our support team.
                </div>
              </div>

              <div className="fxfaq-sideList">
                <a className="fxfaq-pill" href="mailto:info@finesseessentials.co">
                  <span className="ic">✉</span>
                  <span>
                    <b>Email</b>
                    <small>info@finesseessentials.co</small>
                  </span>
                </a>

                <a className="fxfaq-pill" href="https://wa.me/918904185704" target="_blank" rel="noreferrer">
                  <span className="ic">💬</span>
                  <span>
                    <b>WhatsApp</b>
                    <small>+91-8904185704</small>
                  </span>
                </a>

                <div className="fxfaq-hours">
                  <span className="ic">🕒</span>
                  <div>
                    <b>Support Hours</b>
                    <small>Mon–Sat, 10 AM to 8 PM IST</small>
                  </div>
                </div>
              </div>

              <div className="fxfaq-sideFoot">
                <div className="fxfaq-miniBadge">Finesse Essentials Co.</div>
                <div className="fxfaq-miniText">Preserving brilliance.</div>
              </div>
            </div>
          </aside>

          {/* FAQ list */}
          <div className="fxfaq-list">
            {filtered.length === 0 ? (
              <div className="fxfaq-empty">
                <div className="fxfaq-emptyTitle">No results found</div>
                <div className="fxfaq-emptySub">
                  Try searching with different keywords like “COD”, “pets” or “return”.
                </div>
              </div>
            ) : null}

            {filtered.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`${item.q}-${idx}`}
                  className={`fxfaq-item ${isOpen ? "open" : ""}`}
                >
                  <button
                    type="button"
                    className="fxfaq-q"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen ? "true" : "false"}
                  >
                    <div className="fxfaq-qLeft">
                      <span className="fxfaq-emoji">{item.icon}</span>
                      <span className="fxfaq-qText">{item.q}</span>
                    </div>

                    <span className="fxfaq-plus">{isOpen ? "−" : "+"}</span>
                  </button>

                  <div className="fxfaq-ansWrap" style={{ maxHeight: isOpen ? 260 : 0 }}>
                    <div className="fxfaq-ans">{item.a}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
