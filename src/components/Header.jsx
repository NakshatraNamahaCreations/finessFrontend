// src/components/Header.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";
import {
  FaBars,
  FaChevronDown,
  FaTimes,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUser,
} from "react-icons/fa";

import ftLogo from "../assets/ftlogo.png";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const headerRef = useRef(null);
  const location = useLocation();

  const cartCount = 3;

  const topTickerItems = useMemo(
    () => [
      "🧴 Premium cleaning liquids for every corner — floors, fabric, kitchen & bath",
    ],
    []
  );

  const navItems = useMemo(
    () => [
      { label: "Home", to: "/" },

      {
        label: "Floor & Home Cleaners",
        to: "/floor-home-cleaners",
        dropdown: [
          {
            label: "Floor Spark - Floor Cleaning Liquid",
            to: "/floor-home-cleaners/floor-cleaner",
          },
          {
            label: "Glass Glimmer - Glass Cleaning Liquid",
            to: "/floor-home-cleaners/glass-cleaner",
          },
        ],
      },

      {
        label: "Laundry & Fabric Care",
        to: "/laundry-fabric-care",
        dropdown: [
          {
            label: "Fabric Fluff - Fabric Conditioning Liquid",
            to: "/laundry-fabric-care/laundry-liquid",
          },
          {
            label: "Laundry Lumina - Fabric Detergent Liquid",
            to: "/laundry-fabric-care/conditioner",
          },
        ],
      },

      { label: "Dish & Kitchen Care", to: "/dish-kitchen-care" },

      {
        label: "Toilet & Bathroom Cleaners",
        to: "/toilet-bathroom-cleaners",
        dropdown: [
          {
            label: "Toilet Bowl Zen - Toilet Bowl Cleaning Liquid",
            to: "/toilet-bathroom-cleaners/toilet-cleaner",
          },
          {
            label: "Bathroom Bliss - Bathroom Floor Cleaning Liquid",
            to: "/toilet-bathroom-cleaners/bathroom-cleaner",
          },
        ],
      },

      {
        label: "Hand Washes",
        to: "/hand-washes",
        dropdown: [
          { label: "Hand Glisten - Liquid Hand Wash", to: "/hand-washes/foaming" },
        ],
      },

      {
        label: "Auto Care",
        to: "/auto-care",
        dropdown: [
          { label: "Torque Tidy - Premium Auto Shampoo", to: "/auto-care/car-shampoo" },
        ],
      },

      { label: "Contact", to: "/contact" },

      {
        label: "More",
        to: "/more",
        dropdown: [
          { label: "About Us", to: "/about" },
          { label: "Blog", to: "/blog" },
          { label: "FAQ", to: "/faq" },
        ],
      },
    ],
    []
  );

  const closeAll = () => {
    try {
      setMobileOpen(false);
      setOpenDropdown(null);
    } catch (e) {}
  };

  useEffect(() => {
    try {
      closeAll();
    } catch (e) {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e) => {
      try {
        if (!headerRef.current) return;
        if (!headerRef.current.contains(e.target)) setOpenDropdown(null);
      } catch (err) {}
    };
    document.addEventListener("mousedown", onDocClick);
    return () => {
      try {
        document.removeEventListener("mousedown", onDocClick);
      } catch (e) {}
    };
  }, []);

  useEffect(() => {
    const onEsc = (e) => {
      try {
        if (e.key === "Escape") closeAll();
      } catch (err) {}
    };
    document.addEventListener("keydown", onEsc);
    return () => {
      try {
        document.removeEventListener("keydown", onEsc);
      } catch (e) {}
    };
  }, []);

  const toggleDropdown = (key) => {
    try {
      setOpenDropdown((prev) => (prev === key ? null : key));
    } catch (err) {}
  };

  const isActivePath = (to) => {
    try {
      const path = location.pathname || "/";
      return to === "/" ? path === "/" : path.startsWith(to);
    } catch (e) {
      return false;
    }
  };

  return (
    <header className="ft-header" ref={headerRef}>
      {/* ✅ TOP INFO BAR (NOT STICKY) */}
      <div className="ft-topbar">
        <div className="ft-topbar-inner">
          <div className="ft-top-left">
            <span className="ft-top-pill">
              <FaEnvelope className="ft-ic" />
              <a className="ft-top-link" href="mailto:info@finesseessentials.co">
                info@finesseessentials.co
              </a>
            </span>
          </div>

          <div className="ft-top-center">
            <span className="ft-top-pill">
              <FaClock className="ft-ic" />
              Mon–Sat 10:00 AM – 8:00 PM
            </span>
          </div>

          <div className="ft-top-right">
            <span className="ft-follow">Follow :</span>
            <a className="ft-social" href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a className="ft-social" href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a className="ft-social" href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* ✅ TICKER NOW STATIC (NO MOVEMENT) */}
        <div className="ft-ticker" role="region" aria-label="Offers ticker">
          <div className="ft-ticker-static">
            {topTickerItems[0]}
          </div>
        </div>
      </div>

      {/* ✅ ONLY THIS PART IS STICKY */}
      <div className="ft-stickyWrap">
        <div className="ft-mainnav">
          <div className="ft-mainnav-inner">
            <Link className="ft-brand" to="/" onClick={closeAll}>
              <img src={ftLogo} alt="Finesse Essentials" className="ft-logo" />
            </Link>

            <div className="ft-search">
              <FaSearch className="ft-searchIcon" />
              <input className="ft-searchInput" placeholder="Search products..." type="text" />
              <button className="ft-searchBtn" type="button">
                Search
              </button>
            </div>

            <div className="ft-actions">
              <Link className="ft-actionBtn" to="/account" aria-label="Account">
                <FaUser />
                <span className="ft-actionText">Account</span>
              </Link>

              <Link className="ft-actionBtn" to="/wishlist" aria-label="Wishlist">
                <FaHeart />
                <span className="ft-actionText">Wishlist</span>
              </Link>

              <Link className="ft-actionBtn ft-cart" to="/cart" aria-label="Cart">
                <FaShoppingCart />
                <span className="ft-actionText">Cart</span>
                {cartCount > 0 ? <span className="ft-badge">{cartCount}</span> : null}
              </Link>

              <button
                className="ft-hamburger"
                onClick={() => {
                  try {
                    setMobileOpen((s) => !s);
                  } catch (e) {}
                }}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen ? "true" : "false"}
                type="button"
              >
                {mobileOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>

        <div className="ft-menubar">
          <div className="ft-menubar-inner">
            <nav className={`ft-menu ${mobileOpen ? "open" : ""}`} aria-label="Primary">
              {navItems.map((item) => {
                const hasDrop = Array.isArray(item.dropdown) && item.dropdown.length > 0;
                const key = item.label;
                const opened = openDropdown === key;

                return (
                  <div
                    className={`ft-item ${hasDrop ? "has-drop" : ""} ${isActivePath(item.to) ? "active" : ""}`}
                    key={item.label}
                    onMouseEnter={() => {
                      try {
                        if (window.innerWidth > 900 && hasDrop) setOpenDropdown(key);
                      } catch (e) {}
                    }}
                    onMouseLeave={() => {
                      try {
                        if (window.innerWidth > 900 && hasDrop) setOpenDropdown(null);
                      } catch (e) {}
                    }}
                  >
                    <Link
                      to={item.to}
                      className="ft-link"
                      onClick={(e) => {
                        try {
                          const isMobile = window.innerWidth <= 900;
                          if (hasDrop && isMobile) {
                            e.preventDefault();
                            toggleDropdown(key);
                            return;
                          }
                          closeAll();
                        } catch (err) {}
                      }}
                    >
                      {item.label}
                      {hasDrop ? <FaChevronDown className={`ft-chev ${opened ? "rot" : ""}`} /> : null}
                    </Link>

                    {hasDrop ? (
                      <div className={`ft-dropdown ${opened ? "show" : ""}`}>
                        {item.dropdown.map((d) => (
                          <Link key={d.to} to={d.to} className="ft-drop-link" onClick={closeAll}>
                            {d.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="ft-accent-line" />
      </div>
    </header>
  );
}
