// src/pages/PrivacyPolicy.jsx
import React, { useMemo } from "react";
import "./PrivacyPolicy.css";
import {
  FaShieldAlt,
  FaCalendarAlt,
  FaSearch,
  FaDatabase,
  FaUserLock,
  FaTruck,
  FaCreditCard,
  FaChartLine,
  FaCookieBite,
  FaLock,
  FaChild,
  FaEnvelope,
  FaWhatsapp,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

export default function PrivacyPolicy() {
  const effectiveDate = "02/08/2025";

  const sections = useMemo(
    () => [
      {
        id: "intro",
        title: "Privacy Policy",
        icon: <FaShieldAlt />,
        content: (
          <>
            <p className="ppText">
              <b>Effective Date:</b> {effectiveDate}
            </p>
            <p className="ppText">
              At <b>Finesse Essentials Co.</b>, your privacy is important to us. This Privacy Policy
              outlines how we collect, use, protect, and share your personal information when you
              visit or make a purchase from our website.
            </p>
          </>
        ),
      },
      {
        id: "collect",
        title: "🔍 What We Collect",
        icon: <FaDatabase />,
        content: (
          <>
            <p className="ppText">When you use our website, we may collect the following information:</p>

            <div className="ppGrid">
              <div className="ppInfoCard">
                <div className="ppInfoIcon">
                  <FaUserLock />
                </div>
                <div>
                  <div className="ppInfoTitle">Personal Info</div>
                  <div className="ppInfoText">
                    Name, email address, phone number, shipping and billing address
                  </div>
                </div>
              </div>

              <div className="ppInfoCard">
                <div className="ppInfoIcon">
                  <FaCreditCard />
                </div>
                <div>
                  <div className="ppInfoTitle">Payment Info</div>
                  <div className="ppInfoText">
                    UPI details, card details (processed securely via third-party gateways – we don’t store them)
                  </div>
                </div>
              </div>

              <div className="ppInfoCard">
                <div className="ppInfoIcon">
                  <FaTruck />
                </div>
                <div>
                  <div className="ppInfoTitle">Order History</div>
                  <div className="ppInfoText">
                    Products purchased, date of purchase, transaction details
                  </div>
                </div>
              </div>

              <div className="ppInfoCard">
                <div className="ppInfoIcon">
                  <FaChartLine />
                </div>
                <div>
                  <div className="ppInfoTitle">Usage Data</div>
                  <div className="ppInfoText">Device type, browser, IP address</div>
                </div>
              </div>

              <div className="ppInfoCard">
                <div className="ppInfoIcon">
                  <FaEnvelope />
                </div>
                <div>
                  <div className="ppInfoTitle">Marketing Preferences</div>
                  <div className="ppInfoText">Email or SMS subscriptions, feedback, and reviews</div>
                </div>
              </div>
            </div>
          </>
        ),
      },
      {
        id: "use",
        title: "🛡️ How We Use Your Data",
        icon: <FaSearch />,
        bullets: [
          "Process and deliver your orders",
          "Provide order tracking and customer support",
          "Improve our website, products, and user experience",
          "Send relevant updates, offers, and newsletters (only if you opt in)",
          "Prevent fraudulent transactions and enhance security",
        ],
      },
      {
        id: "share",
        title: "🧾 Sharing Your Information",
        icon: <FaShieldAlt />,
        content: (
          <>
            <p className="ppText">
              We do not sell or rent your personal information to third parties.
            </p>
            <p className="ppText">We only share it with:</p>
            <ul className="ppList">
              <li>
                Trusted service providers (e.g., courier partners, payment gateways, analytics platforms) to fulfil services
              </li>
              <li>Legal or regulatory bodies, if required by law</li>
            </ul>
            <p className="ppText ppMuted">
              All partners are required to handle your data with the same level of care and confidentiality.
            </p>
          </>
        ),
      },
      {
        id: "cookies",
        title: "🍪 Cookies & Tracking",
        icon: <FaCookieBite />,
        content: (
          <p className="ppText">
            Our website uses cookies to enhance user experience, remember preferences, and analyze site traffic.
            You can disable cookies in your browser settings, but some features may not work as intended.
          </p>
        ),
      },
      {
        id: "security",
        title: "🔐 Data Security",
        icon: <FaLock />,
        content: (
          <>
            <p className="ppText">We take reasonable steps to protect your information through:</p>
            <ul className="ppList">
              <li>SSL encryption</li>
              <li>Secure payment gateways</li>
              <li>Limited access controls</li>
            </ul>
            <p className="ppText ppMuted">
              However, no system is 100% secure — so we encourage you to use strong passwords and avoid sharing sensitive information unnecessarily.
            </p>
          </>
        ),
      },
      {
        id: "children",
        title: "👶 Children's Privacy",
        icon: <FaChild />,
        content: (
          <p className="ppText">
            Our website is not intended for users under the age of 13. We do not knowingly collect personal data from children.
          </p>
        ),
      },
      {
        id: "choices",
        title: "✉️ Your Choices",
        icon: <FaEnvelope />,
        bullets: [
          "Opt out of marketing emails at any time using the “Unsubscribe” link",
          "Update or correct your personal information by contacting us",
          "Request data deletion by emailing",
        ],
      },
      {
        id: "contact",
        title: "📞 Contact Us",
        icon: <FaCalendarAlt />,
        content: (
          <>
            <p className="ppText">
              For questions about this policy or your data, contact us at:
            </p>

            <div className="ppContactGrid">
              <a className="ppContactCard" href="mailto:info@finesseessentials.co">
                <div className="ppContactIcon">
                  <FaEnvelope />
                </div>
                <div>
                  <div className="ppContactLabel">Email</div>
                  <div className="ppContactValue">info@finesseessentials.co</div>
                </div>
                <FaArrowRight className="ppGo" />
              </a>

              <a
                className="ppContactCard"
                href="https://wa.me/918904185704"
                target="_blank"
                rel="noreferrer"
              >
                <div className="ppContactIcon">
                  <FaWhatsapp />
                </div>
                <div>
                  <div className="ppContactLabel">WhatsApp</div>
                  <div className="ppContactValue">+91-8904185704</div>
                </div>
                <FaArrowRight className="ppGo" />
              </a>
            </div>

            <div className="ppBrandNote">
              <div className="ppBrandNoteIcon">
                <FaCheckCircle />
              </div>
              <div>
                <div className="ppBrandNoteTitle">Finesse Essentials Co.</div>
                <div className="ppBrandNoteText">Preserving brilliance. Respecting your privacy.</div>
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
    <div className="ppPage">
      {/* HERO */}
      <div className="ppHero">
        <div className="ppHeroInner">
          <div className="ppPill">
            <FaShieldAlt /> Privacy • Security • Transparency
          </div>
          <h1 className="ppHeroTitle">Privacy Policy</h1>
          <p className="ppHeroSub">
            We collect only what we need, protect it carefully, and use it to deliver a smooth shopping experience.
          </p>

          <div className="ppQuick">
            <div className="ppQuickCard">
              <div className="ppQuickIcon">
                <FaLock />
              </div>
              <div>
                <div className="ppQuickTitle">Secure Payments</div>
                <div className="ppQuickText">We don’t store your card/UPI details</div>
              </div>
            </div>

            <div className="ppQuickCard">
              <div className="ppQuickIcon">
                <FaCookieBite />
              </div>
              <div>
                <div className="ppQuickTitle">Cookies</div>
                <div className="ppQuickText">Used to improve experience & analytics</div>
              </div>
            </div>

            <div className="ppQuickCard">
              <div className="ppQuickIcon">
                <FaUserLock />
              </div>
              <div>
                <div className="ppQuickTitle">Your Control</div>
                <div className="ppQuickText">Opt-out, update info, request deletion</div>
              </div>
            </div>
          </div>
        </div>
        <div className="ppGlow" />
      </div>

      <div className="ppWrap">
        <div className="ppLayout">
          {/* MAIN */}
          <main className="ppMain">
            {sections.map((sec) => (
              <section className="ppCard" key={sec.id} id={sec.id}>
                <div className="ppCardHead">
                  <div className="ppIcon">{sec.icon}</div>
                  <div className="ppCardTitle">{sec.title}</div>
                </div>

                <div className="ppBody">
                  {sec.content ? sec.content : null}

                  {Array.isArray(sec.bullets) ? (
                    <ul className="ppList">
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
          <aside className="ppSide">
            <div className="ppSideCard">
              <div className="ppSideTitle">On this page</div>
              <div className="ppSideSub">Jump to a section</div>

              <div className="ppNav">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="ppNavItem"
                    onClick={() => scrollTo(s.id)}
                  >
                    <span className="ppNavDot" />
                    <span className="ppNavText">{s.title}</span>
                  </button>
                ))}
              </div>

              <div className="ppMini">
                <div className="ppMiniRow">
                  <span className="ppMiniLabel">Effective Date</span>
                  <span className="ppMiniValue">{effectiveDate}</span>
                </div>
                <div className="ppMiniRow">
                  <span className="ppMiniLabel">Company</span>
                  <span className="ppMiniValue">Finesse Essentials Co.</span>
                </div>
              </div>

              <div className="ppSideActions">
                <a className="ppBtn ppBtnMail" href="mailto:info@finesseessentials.co">
                  <FaEnvelope /> Email Support
                </a>
                <a
                  className="ppBtn ppBtnWa"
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
