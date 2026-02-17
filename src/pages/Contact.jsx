import React, { useMemo, useState } from "react";
import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaPaperPlane } from "react-icons/fa";

export default function Contact() {
  const info = useMemo(
    () => ({
      phone: "+91 8904185704",
      email: "info@finesseessentials.co",
      address: "Plot No. R-126/1, KSSIDC Industrial Estate Hebbal, Mysuru – 570016",
      mapQuery: "Plot No. R-126/1, KSSIDC Industrial Estate Hebbal, Mysuru 570016",
      whatsappNumber: "918904185704", // ✅ for whatsapp link
    }),
    []
  );

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const onChange = (k, v) => {
    try {
      setForm((p) => ({ ...p, [k]: v }));
    } catch (e) {}
  };

  const onSubmit = (e) => {
    try {
      e.preventDefault();
      // ✅ replace with your API later
      alert(
        `Thanks! We received your message.\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nMessage: ${form.message}`
      );
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      alert("Something went wrong. Please try again.");
    }
  };

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.mapQuery)}`;
  const waUrl = `https://wa.me/${info.whatsappNumber}`;

  return (
    <section className="fc-contact">
      {/* HERO */}
      <div className="fc-contact-hero">
        <div className="fc-hero-inner">
          <div className="fc-badge">Contact</div>
          <h1 className="fc-title">Let’s keep it simple — reach out anytime.</h1>
          <p className="fc-sub">
            If you have any questions or suggestions, don’t hesitate to get in touch with us.
          </p>
        </div>
        <div className="fc-hero-glow" aria-hidden="true" />
      </div>

      {/* CONTENT */}
      <div className="fc-wrap">
        {/* LEFT: INFO */}
        <aside className="fc-left">
          <div className="fc-card fc-infoCard">
            <h2 className="fc-h2">Contact Details</h2>
            <p className="fc-muted">
              Prefer quick support? WhatsApp us. For formal queries, email works best.
            </p>

            <div className="fc-infoList">
              <div className="fc-infoRow">
                <div className="fc-icBox">
                  <FaPhoneAlt />
                </div>
                <div className="fc-infoText">
                  <div className="fc-k">PH</div>
                  <a className="fc-v" href={`tel:${info.phone.replace(/\s/g, "")}`}>
                    {info.phone}
                  </a>
                </div>
              </div>

              <div className="fc-infoRow">
                <div className="fc-icBox">
                  <FaEnvelope />
                </div>
                <div className="fc-infoText">
                  <div className="fc-k">EMAIL</div>
                  <a className="fc-v" href={`mailto:${info.email}`}>
                    {info.email}
                  </a>
                </div>
              </div>

              <div className="fc-infoRow">
                <div className="fc-icBox">
                  <FaMapMarkerAlt />
                </div>
                <div className="fc-infoText">
                  <div className="fc-k">POST</div>
                  <a className="fc-v" href={mapUrl} target="_blank" rel="noreferrer">
                    {info.address}
                  </a>
                </div>
              </div>
            </div>

            <div className="fc-actions">
              <a className="fc-btn fc-btnPrimary" href={waUrl} target="_blank" rel="noreferrer">
                <FaWhatsapp /> WhatsApp Us
              </a>
              <a className="fc-btn fc-btnGhost" href={mapUrl} target="_blank" rel="noreferrer">
                <FaMapMarkerAlt /> Open Map
              </a>
            </div>

            <div className="fc-note">
              Support Hours: <b>Mon–Sat, 10 AM – 8 PM IST</b>
            </div>
          </div>

          <div className="fc-card fc-mini">
            <div className="fc-miniTitle">Finesse Essentials Co.</div>
            <div className="fc-miniSub">Preserving brilliance.</div>
          </div>
        </aside>

        {/* RIGHT: FORM */}
        <main className="fc-right">
          <div className="fc-card fc-formCard">
            <h2 className="fc-h2">Send us a message</h2>
            <p className="fc-muted">
              Share your query — we’ll respond as soon as possible.
            </p>

            <form className="fc-form" onSubmit={onSubmit}>
              <div className="fc-grid">
                <label className="fc-field">
                  <span>Name</span>
                  <input
                    value={form.name}
                    onChange={(e) => onChange("name", e.target.value)}
                    placeholder="Your name"
                    required
                  />
                </label>

                <label className="fc-field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => onChange("email", e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label className="fc-field">
                  <span>Phone</span>
                  <input
                    value={form.phone}
                    onChange={(e) => onChange("phone", e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </label>

                <label className="fc-field fc-fieldFull">
                  <span>Message</span>
                  <textarea
                    value={form.message}
                    onChange={(e) => onChange("message", e.target.value)}
                    placeholder="Type your message..."
                    rows={6}
                    required
                  />
                </label>
              </div>

              <button className="fc-submit" type="submit">
                <FaPaperPlane /> Send Message
              </button>
            </form>

            <div className="fc-footHint">
              By sending this message, you agree to be contacted by email/phone for support.
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}
