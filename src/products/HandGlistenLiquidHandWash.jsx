import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";
import "./FabricFluffFabricConditioningLiquid.css";

/* ✅ MAIN CATEGORY NAME */
const MAIN_CATEGORY_NAME = "Hand Washes";

/* ================= LOCAL CART HELPERS ================= */

function safeParse(json, fallback) {
  try {
    return JSON.parse(json) ?? fallback;
  } catch {
    return fallback;
  }
}

function addToLocalCart(item) {
  try {
    const raw = localStorage.getItem("cart_items");
    const existing = safeParse(raw, []);
    const next = Array.isArray(existing) ? [...existing] : [];

    const idx = next.findIndex(
      (x) =>
        x.productId === item.productId &&
        x.packSize === item.packSize
    );

    if (idx >= 0) next[idx].qty += item.qty;
    else next.push(item);

    localStorage.setItem("cart_items", JSON.stringify(next));
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export default function FabricFluffFabricConditioningLiquid() {

  const [products, setProducts] = useState([]);
  const [selectedPack, setSelectedPack] = useState({});
  const [qty, setQty] = useState({});

  /* ================= FETCH PRODUCTS ================= */

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {

      /* ---------- FETCH CATEGORIES ---------- */
      const catRes = await axios.get(
        "http://localhost:5000/api/categories"
      );

      const allCategories = catRes.data;

      const mainCategory = allCategories.find(
        c => c.name === MAIN_CATEGORY_NAME
      );

      if (!mainCategory) return;

      const subCategories = allCategories.filter(
        c => c.parentCategory?._id === mainCategory._id
      );

      const subCategoryIds = subCategories.map(c => c._id);

      /* ---------- FETCH PRODUCTS ---------- */
      const prodRes = await axios.get(
        "http://localhost:5000/api/products"
      );

      const formatted = prodRes.data
        .filter(p =>
          subCategoryIds.includes(p.category?._id)
        )
        .map(p => ({
          id: p._id,
          title: p.productName,
          image: p.images?.length
            ? `http://localhost:5000${p.images[0]}`
            : "",
          variants: (p.variants || []).map(v => ({
            size: `${v.quantity} ${v.unit}`,
            price: v.price,
          }))
        }));

      setProducts(formatted);

      /* init qty */
      const initQty = {};
      formatted.forEach(p => {
        initQty[p.id] = 1;
      });
      setQty(initQty);

    } catch (err) {
      console.log(err);
    }
  };

  /* ================= HELPERS ================= */

  const getPriceText = (variants) => {
    const prices = variants.map(v => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);

    return min === max
      ? `Rs.${min}`
      : `Rs.${min} - Rs.${max}`;
  };

  const setProductQty = (id, value) => {
    const safe = Math.max(1, Number(value || 1));
    setQty(prev => ({ ...prev, [id]: safe }));
  };

  const onAddToCart = (p) => {
    const pack = selectedPack[p.id];
    const quantity = qty[p.id] || 1;

    if (!pack) {
      alert("Please select pack size.");
      return;
    }

    addToLocalCart({
      productId: p.id,
      title: p.title,
      image: p.image,
      packSize: pack,
      qty: quantity,
      priceText: getPriceText(p.variants),
      addedAt: new Date().toISOString(),
    });

    alert("Added to cart!");
  };

  /* ================= UI (UNCHANGED DESIGN) ================= */

  return (
    <div className="ff2-page">

      <div className="ff2-breadcrumb">
        <span className="ff2-crumb">Home</span>
        <span className="ff2-sep">/</span>
        <span className="ff2-crumbActive">
          {MAIN_CATEGORY_NAME}
        </span>
      </div>

      <div className="ff2-layout">

        {/* LEFT SIDEBAR */}
        <aside className="ff2-sidebar">
          <div className="ff2-sideCard">
            <div className="ff2-sideTitle">Category</div>
            <div className="ff2-sideDivider" />

            <button className="ff2-allProducts active">
              <span>All Products</span>
              <span className="ff2-pillCount">{products.length}</span>
            </button>

            <div className="ff2-sideSectionLabel">
              {MAIN_CATEGORY_NAME}
            </div>
          </div>
        </aside>

        {/* RIGHT CONTENT */}
        <main className="ff2-content">

          <div className="fhc-headingRow">
            <div>
              <h1 className="fhc-title">{MAIN_CATEGORY_NAME}</h1>
              <p className="fhc-sub">
                Curated essentials that clean with purpose — refined routines, elevated.
              </p>
            </div>

            <div className="fhc-chip">
              Showing {products.length} items
            </div>
          </div>

          <div className="ff2-productsArea">

            {products.map(p => (
              <div key={p.id} className="ff2-card">

                <div className="ff2-cardTop">
                  <div className="ff2-imgArea">
                    <img className="ff2-img" src={p.image} alt={p.title} />
                  </div>
                </div>

                <div className="ff2-cardBody">

                  <div className="ff2-productTitle">{p.title}</div>

                  <div className="ff2-price">
                    {getPriceText(p.variants)}
                  </div>

                  <select
                    className="ff2-packSelect"
                    value={selectedPack[p.id] || ""}
                    onChange={(e) =>
                      setSelectedPack(prev => ({
                        ...prev,
                        [p.id]: e.target.value
                      }))
                    }
                  >
                    <option value="">Select Pack size</option>
                    {p.variants.map(v => (
                      <option key={v.size} value={v.size}>
                        {v.size}
                      </option>
                    ))}
                  </select>

                  <div className="ff2-actions">
                    <div className="ff2-stepper">
                      <button
                        className="ff2-stepBtn"
                        onClick={() =>
                          setProductQty(p.id, (qty[p.id] || 1) - 1)
                        }
                      >−</button>

                      <div className="ff2-stepValue">
                        {qty[p.id] || 1}
                      </div>

                      <button
                        className="ff2-stepBtn"
                        onClick={() =>
                          setProductQty(p.id, (qty[p.id] || 1) + 1)
                        }
                      >+</button>
                    </div>

                    <button
                      className="ff2-addBtn"
                      onClick={() => onAddToCart(p)}
                    >
                      Add to Cart
                    </button>
                  </div>

                </div>
              </div>
            ))}

            <div className="ff2-empty" />

          </div>
        </main>
      </div>
    </div>
  );
}
