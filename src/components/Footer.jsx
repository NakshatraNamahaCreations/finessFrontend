// Footer.jsx
import React, { useState, useEffect } from "react";
import "./Footer.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaShippingFast,
  FaUndoAlt,
  FaLock,
  FaAward,
  FaArrowUp,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      try {
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        setShowBackToTop(y > 150);
      } catch (e) {}
    };

    try {
      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();
    } catch (e) {}

    return () => {
      try {
        window.removeEventListener("scroll", handleScroll);
      } catch (e) {}
    };
  }, []);

  const scrollToTop = () => {
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      try {
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      } catch (err) {}
    }
  };

  const whatsappNumber = "+918904185704";
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(
    /\D/g,
    ""
  )}?text=Hello%20Finesse%20Essentials!%20I%20have%20a%20question...`;

  return (
    <>
      <footer className="fe-footer">
        {/* TOP FEATURE BAR */}
        <div className="fe-feature-wrap">
          <div className="fe-feature">
            <div className="fe-feature-icon">
              <FaShippingFast />
            </div>
            <div>
              <div className="fe-ftitle">Fast Delivery</div>
              <div className="fe-fsub">Quick doorstep delivery</div>
            </div>
          </div>

          <div className="fe-feature">
            <div className="fe-feature-icon">
              <FaUndoAlt />
            </div>
            <div>
              <div className="fe-ftitle">Easy Returns</div>
              <div className="fe-fsub">Hassle-free policy</div>
            </div>
          </div>

          <div className="fe-feature">
            <div className="fe-feature-icon">
              <FaLock />
            </div>
            <div>
              <div className="fe-ftitle">Secure Payment</div>
              <div className="fe-fsub">100% secure checkout</div>
            </div>
          </div>

          <div className="fe-feature">
            <div className="fe-feature-icon">
              <FaAward />
            </div>
            <div>
              <div className="fe-ftitle">Premium Quality</div>
              <div className="fe-fsub">Trusted essentials</div>
            </div>
          </div>
        </div>

        {/* MAIN FOOTER */}
        <div className="fe-main">
          <div className="fe-glow fe-glow-1" />
          <div className="fe-glow fe-glow-2" />
          <div className="fe-pattern" />

          <div className="fe-inner">
            {/* Brand + Contact + Social */}
            <div className="fe-brand">
              <div className="fe-logoRow">
                <div className="fe-mark">FE</div>
                <div className="fe-brandText">
                  <div className="fe-brandName">Finesse Essentials</div>
                  <div className="fe-tagline">
                    Everyday cleaning essentials crafted for freshness, shine,
                    and care.
                  </div>
                </div>
              </div>

              <div className="fe-contactCard">
                <div className="fe-contactLine">
                  <FaPhoneAlt className="fe-contact-icon" />
                  <div>
                    <span>Call us:</span>{" "}
                    <a href="tel:+918904185704">+91 89041 85704</a>
                  </div>
                </div>

                <div className="fe-contactLine">
                  <FaEnvelope className="fe-contact-icon" />
                  <div>
                    <span>Email:</span>{" "}
                    <a href="mailto:info@finesseessentials.co">
                      info@finesseessentials.co
                    </a>
                  </div>
                </div>

                <div className="fe-contactHours">Mon–Sat, 10 AM – 8 PM IST</div>
              </div>

              <div className="fe-socialRow">
                <span className="fe-follow">Follow us</span>
                <a href="#" className="fe-social" aria-label="Facebook">
                  <FaFacebookF />
                </a>
                <a href="#" className="fe-social" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="#" className="fe-social" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="fe-col">
              <h4 className="fe-title">Company</h4>
              <a className="fe-link" href="/about">
                About Us
              </a>
              <a className="fe-link" href="/philosophy">
                Our Philosophy
              </a>
              <a className="fe-link" href="/contact">
                Contact Us
              </a>
              <a className="fe-link" href="/blog">
                Blog
              </a>
            </div>

            <div className="fe-col">
              <h4 className="fe-title">Products</h4>
              <a className="fe-link" href="/products">
                All Products
              </a>
              <a className="fe-link" href="/bestsellers">
                Bestsellers
              </a>
              <a className="fe-link" href="/floor-home-cleaners">
                Floor & Home Cleaners
              </a>
              <a className="fe-link" href="/laundry-fabric-care">
                Laundry & Fabric Care
              </a>
              <a className="fe-link" href="/dish-kitchen-care">
                Dish & Kitchen Care
              </a>
              <a className="fe-link" href="/auto-care">
                Auto Care
              </a>
            </div>

            <div className="fe-col">
              <h4 className="fe-title">Support</h4>
              <a className="fe-link" href="/faq">
                FAQs
              </a>
              <a className="fe-link" href="/shipping-returns">
                Shipping & Returns
              </a>
              <a className="fe-link" href="/privacy-policy">
                Privacy Policy
              </a>
              <a className="fe-link" href="/terms">
                Terms & Conditions
              </a>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="fe-bottom">
            <div className="fe-bottomInner">
              <div className="fe-copy">
                © {new Date().getFullYear()} Finesse Essentials. All rights
                reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ✅ Floating Action Buttons */}
      <div className="floating-actions">
        {/* ✅ WhatsApp (always visible) */}
        <a
          href={whatsappLink}
          className="floating-btn whatsapp-btn always-visible"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <FaWhatsapp />
        </a>

        {/* ✅ Back to Top (visible after scroll) */}
        <button
          type="button"
          className={`floating-btn back-to-top-btn ${
            showBackToTop ? "visible" : ""
          }`}
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <FaArrowUp />
          <span className="bt-label">Top</span>
        </button>
      </div>
    </>
  );
}
