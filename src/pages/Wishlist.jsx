import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import "./Wishlist.css";

const USER_ID = "65f12c3c1a2b3c4d5e6f7890";

export default function Cart() {

  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeType, setActiveType] = useState("all");

  /* ✅ CART STATES */
  const [selectedSize, setSelectedSize] = useState({});
  const [qty, setQty] = useState({});

  /* ================= FETCH DATA ================= */

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {

      const catRes = await axios.get(
        "http://localhost:5000/api/categories"
      );
      setCategories(catRes.data);

      const res = await axios.get(
        `http://localhost:5000/api/wishlist/${USER_ID}`
      );

      const formatted = res.data
        .filter(w => w.productId)
        .map(w => {
          const p = w.productId;

          return {
            wishlistId: w._id,
            id: p._id,
            slug: p.category?._id,
            name: p.productName,
            img: p.images?.length
              ? `http://localhost:5000${p.images[0]}`
              : "",
            variants: (p.variants || []).map(v => ({
              size: `${v.quantity} ${v.unit}`,
              price: v.price
            }))
          };
        });

      setProducts(formatted);

      /* ✅ INIT QTY */
      const initQty = {};
      formatted.forEach(p => {
        initQty[p.id] = 1;
      });
      setQty(initQty);

    } catch (err) {
      console.log(err);
    }
  };

  /* ================= REMOVE FROM WISHLIST ================= */

  const removeFromWishlist = async (wishlistId) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/wishlist/${wishlistId}`
      );

      setProducts(prev =>
        prev.filter(p => p.wishlistId !== wishlistId)
      );

    } catch (err) {
      console.log(err);
    }
  };

  /* ================= CART HELPERS ================= */

  const setProductQty = (id, next) => {
    const safe = Math.max(1, Number(next || 1));
    setQty(prev => ({ ...prev, [id]: safe }));
  };

  const addToCart = async (p) => {
    try {

      const size = selectedSize[p.id];
      const quantity = Number(qty[p.id] || 1);

      if (!size) {
        alert("Please select pack size");
        return;
      }

      await axios.post(
        "http://localhost:5000/api/cart/add",
        {
          userId: USER_ID,
          productId: p.id,
          quantity,
          packSize: size
        }
      );

      alert("Added to cart");

    } catch (err) {
      console.log(err);
    }
  };

  /* ================= SIDEBAR ================= */

  const sidebar = useMemo(() => {

    const subCats = categories.filter(c => c.parentCategory);

    const items = subCats
      .map(cat => {
        const count = products.filter(
          p => p.slug === cat._id
        ).length;

        return {
          slug: cat._id,
          label: cat.name,
          count,
          to: `/wishlist?type=${cat._id}`,
        };
      })
      .filter(item => item.count > 0);

    return {
      title: "Category",
      items
    };

  }, [categories, products]);

  /* ================= FILTER ================= */

  const getFilterFromUrl = () => {
    const params = new URLSearchParams(location.search);
    return params.get("type") || "all";
  };

  useEffect(() => {
    setActiveType(getFilterFromUrl());
  }, [location.search]);

  const filteredProducts = useMemo(() => {
    if (activeType === "all") return products;
    return products.filter(p => p.slug === activeType);
  }, [products, activeType]);

  /* ================= HELPERS ================= */

  const formatINR = (n) =>
    `Rs.${Number(n || 0).toLocaleString("en-IN")}`;

  const getRangeText = (variants) => {
    if (!variants.length) return "Rs.0";
    const prices = variants.map(v => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max
      ? formatINR(min)
      : `${formatINR(min)} - ${formatINR(max)}`;
  };

  /* ================= UI ================= */

  return (
    <section className="laf-page">
      <div className="laf-wrap">

        {/* LEFT SIDEBAR */}
        <aside className="laf-side">
          <div className="laf-sideCard">

            <div className="laf-sideTop">
              <div className="laf-sideTitle">Category</div>
            </div>

            <div className="laf-sideBody">

              <Link
                to="/wishlist"
                className={`laf-link ${activeType === "all" ? "active" : ""}`}
              >
                <span className="laf-linkText">All Wishlist</span>
                <span className="laf-count">{products.length}</span>
              </Link>

              <div className="laf-links">
                {sidebar.items.map(it => (
                  <Link
                    key={it.slug}
                    to={it.to}
                    className={`laf-link ${activeType === it.slug ? "active" : ""}`}
                  >
                    <span className="laf-linkText">{it.label}</span>
                    <span className="laf-count">{it.count}</span>
                  </Link>
                ))}
              </div>

            </div>
          </div>
        </aside>

        {/* RIGHT GRID */}
        <main>

          <h1 className="fh-title">My Wishlist</h1>
          <br />

          <div className="laf-grid">

            {filteredProducts.length === 0 && (
              <div className="laf-empty">
                Your wishlist is empty
              </div>
            )}

            {filteredProducts.map(p => (
              <article key={p.id} className="laf-card">

                {/* REMOVE HEART */}
                <button
                  className="laf-heart"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    removeFromWishlist(p.wishlistId);
                  }}
                >
                  <FaHeart />
                </button>

                <div className="laf-imgBox">
                  <img src={p.img} alt={p.name} className="laf-img" />
                </div>

                <div className="laf-info">

                  <h3 className="laf-name">{p.name}</h3>

                  <div className="laf-price">
                    {getRangeText(p.variants)}
                  </div>

                  {/* PACK SIZE */}
                  {p.variants.length > 0 && (
                    <div className="laf-row">
                      <select
                        className="laf-packSelect"
                        value={selectedSize?.[p.id] || ""}
                        onChange={(e) =>
                          setSelectedSize(prev => ({
                            ...prev,
                            [p.id]: e.target.value
                          }))
                        }
                      >
                        <option value="" disabled>
                          Select Pack Size
                        </option>

                        {p.variants.map(v => (
                          <option key={v.size} value={v.size}>
                            {v.size} — {formatINR(v.price)}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* QTY + CART */}
                  {p.variants.length > 0 && (
                    <div className="laf-cartRow">

                      <div className="laf-qty">
                        <button
                          className="laf-qtyBtn"
                          onClick={() =>
                            setProductQty(p.id, (qty?.[p.id] || 1) - 1)
                          }
                        >−</button>

                        <input
                          className="laf-qtyInput"
                          value={qty?.[p.id] || 1}
                          onChange={(e) =>
                            setProductQty(p.id, e.target.value)
                          }
                        />

                        <button
                          className="laf-qtyBtn"
                          onClick={() =>
                            setProductQty(p.id, (qty?.[p.id] || 1) + 1)
                          }
                        >+</button>
                      </div>

                      <button
                        className="laf-addBtn"
                        onClick={() => addToCart(p)}
                      >
                        Add to Cart
                      </button>

                    </div>
                  )}

                </div>

              </article>
            ))}

          </div>

        </main>
      </div>
    </section>
  );
}
