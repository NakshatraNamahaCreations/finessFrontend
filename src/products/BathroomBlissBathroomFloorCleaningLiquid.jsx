import React, { useMemo, useEffect, useState } from "react";
import "./FloorSparkFloorCleaningLiquid.css";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import axios from "axios";

const USER_ID = "65f12c3c1a2b3c4d5e6f7890";



/* ================= CATEGORY FILTER ================= */

const FLOOR_SPARK_CATEGORY_NAME =
  "Bathroom Bliss, Bathroom floor cleaning liquid";

/* ================= SAFE PARSE ================= */

function safeParse(json, fallback) {
  try {
    return JSON.parse(json) ?? fallback;
  } catch {
    return fallback;
  }
}

/* ================= CART ================= */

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

    if (idx >= 0) {
      next[idx].qty += item.qty;
    } else {
      next.push(item);
    }

    localStorage.setItem("cart_items", JSON.stringify(next));
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export default function BathroomBlissBathroomFloorCleaningLiquid() {
  /* ================= STATE ================= */
const [qty, setQty] = useState({});
const [selectedSize, setSelectedSize] = useState({});

const [wishlist, setWishlist] = useState([]);
const [loadingWishlist, setLoadingWishlist] = useState({});
const [loadingCart, setLoadingCart] = useState({});

const [rawProducts, setRawProducts] = useState([]);
const [sortBy, setSortBy] = useState("most_popular");

  /* ================= FETCH PRODUCTS ================= */

useEffect(() => {
  fetchProducts();
  fetchWishlist();
}, []);


  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products"
      );

      const formatted = res.data
        .filter(
          (p) =>
            p.category?.name ===
            FLOOR_SPARK_CATEGORY_NAME
        )
        .map((p) => ({
          id: p._id,
          title: p.productName,
          image: p.images?.length
            ? `http://localhost:5000${p.images[0]}`
            : "",
          tag: null,
          variants: (p.variants || []).map((v) => ({
            size: `${v.quantity} ${v.unit}`,
            price: v.price,
            mrp: v.discountPrice || v.price,
          })),
        }));

      setRawProducts(formatted);

      // initialize quantity
      const qtyInit = {};
      formatted.forEach((p) => {
        qtyInit[p.id] = 1;
      });
      setQtyById(qtyInit);

    } catch (err) {
      console.log(err);
    }
  };

  const fetchWishlist = async () => {
  try {
    const res = await axios.get(
      `http://localhost:5000/api/wishlist/${USER_ID}`
    );

    setWishlist(
      res.data.filter(w => w && w.productId)
    );
  } catch (err) {
    console.log(err);
  }
};


  /* ================= HELPERS ================= */

  function fmt(n) {
    return Number(n).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  const isInWishlist = (productId) => {
  return wishlist.some(
    w => w.productId?._id === productId
  );
};

const toggleWishlist = async (productId) => {
  try {
    setLoadingWishlist(prev => ({
      ...prev,
      [productId]: true
    }));

    const existing = wishlist.find(
      w => w.productId?._id === productId
    );

    // REMOVE
    if (existing) {
      await axios.delete(
        `http://localhost:5000/api/wishlist/${existing._id}`
      );

      setWishlist(prev =>
        prev.filter(w => w.productId?._id !== productId)
      );
      return;
    }

    // ADD
    const res = await axios.post(
      "http://localhost:5000/api/wishlist/add",
      { userId: USER_ID, productId }
    );

    setWishlist(prev => [
      ...prev,
      {
        ...res.data.item,
        productId: { _id: productId }
      }
    ]);

  } catch (err) {
    console.log(err);
  } finally {
    setLoadingWishlist(prev => ({
      ...prev,
      [productId]: false
    }));
  }
};


  function minPrice(prod) {
    return Math.min(...prod.variants.map((v) => v.price || 0));
  }

  function priceRange(prod) {
    const prices = prod.variants.map((v) => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);

    return min === max
      ? `₹${fmt(min)}`
      : `₹${fmt(min)} `;
  }

  function getSelectedVariant(prod) {
    const s = selectedSize?.[prod.id];
    return prod.variants.find((v) => v.size === s);
  }

  function setProductQty(id, next) {
    const safe = Math.max(1, Math.min(99, Number(next || 1)));
    setQtyById((prev) => ({ ...prev, [id]: safe }));
  }

  /* ================= SORT ================= */

  const visibleProducts = useMemo(() => {
    let list = [...rawProducts];

    if (sortBy === "price_low") {
      list.sort((a, b) => minPrice(a) - minPrice(b));
    } else if (sortBy === "price_high") {
      list.sort((a, b) => minPrice(b) - minPrice(a));
    }

    return list;
  }, [rawProducts, sortBy]);

  /* ================= ADD TO CART ================= */

  const handleAddToCart = (p) => {
    const v = getSelectedVariant(p);
    const qty = qtyById[p.id] || 1;

    if (!v) {
      alert("Please select pack size.");
      return;
    }

    const cartItem = {
      productId: p.id,
      title: p.title,
      image: p.image,
      packSize: v.size,
      qty,
      priceText: `₹${fmt(v.price)}`,
      addedAt: new Date().toISOString(),
    };

    const res = addToLocalCart(cartItem);

    if (!res.ok) {
      alert("Failed to add item.");
      return;
    }

    alert("Added to cart!");
  };

  /* ================= COUNTS ================= */

  const counts = useMemo(() => {
    return {
      all: rawProducts.length,
      floorSpark: rawProducts.length,
    };
  }, [rawProducts]);

  /* ================= UI ================= */
function setProductQty(id, next) {
  const safe = Math.max(1, Math.min(99, Number(next || 1)));

  setQty((prev) => ({
    ...prev,
    [id]: safe,
  }));
}

const onAddToCart = async (p) => {
  try {
    const selected = selectedSize?.[p.id];
    const quantity = qty?.[p.id] || 1;

    if (!selected) {
      alert("Please select pack size");
      return;
    }

    setLoadingCart(prev => ({
      ...prev,
      [p.id]: true
    }));

    await axios.post(
      "http://localhost:5000/api/cart/add",
      {
        userId: USER_ID,
        productId: p.id,
        quantity,
        packSize: selected
      }
    );

    alert("Added to cart");

  } catch (err) {
    console.log(err);
  } finally {
    setLoadingCart(prev => ({
      ...prev,
      [p.id]: false
    }));
  }
};


  return (
    <div className="fh-page">
      {/* Breadcrumb */}
      <div className="fh-breadcrumb">
        <span className="fh-crumb">Home</span>
        <span className="fh-sep">/</span>
        <span className="fh-crumbActive">
          Bathroom Bliss, Bathroom floor cleaning liquid
        </span>
      </div>

      <div className="fh-layout">
        {/* LEFT SIDEBAR */}
        <aside className="fh-sidebar">
          <div className="fh-sideCard">
            <div className="fh-sideTitle">Category</div>
            <div className="fh-sideDivider" />

            <button className="fh-allProducts active">
              <span>All Products</span>
              <span className="fh-pillCount">
                {counts.all}
              </span>
            </button>

            <div className="fh-sideSectionLabel">
              Bathroom Bliss, Bathroom floor cleaning liquid
            </div>

            <button className="fh-sideItem active">
              <span className="fh-dot" />
              <span className="fh-sideItemText">
                Bathroom Bliss, Bathroom floor cleaning liquid
              </span>
              <span className="fh-countBubble">
                {counts.floorSpark}
              </span>
            </button>
          </div>

          <div className="fh-tipCard">
            <div className="fh-tipPill">FINESSE TIP</div>
            <div className="fh-tipTitle">
              Pick a fragrance that matches your mood
            </div>
            <div className="fh-tipSub">
              Lavender for calm • Mandarin for fresh energy
            </div>
          </div>
        </aside>

        {/* RIGHT CONTENT */}
        <main className="fh-content">
          <div className="fh-topRow">
            <div>
              <h1 className="fh-title">
                Bathroom Bliss, Bathroom floor cleaning liquid
              </h1>
              <p className="fh-subtitle">
                Curated essentials that clean with purpose — refined routines, elevated.
              </p>
            </div>

            <div className="fh-sortWrap">
              <span className="fh-sortLabel">
                Sort by :
              </span>
              <select
                className="fh-sortSelect"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
              >
                <option value="most_popular">
                  Most Popular
                </option>
                <option value="price_low">
                  Price Low to High
                </option>
                <option value="price_high">
                  Price High to Low
                </option>
              </select>

              <div className="fh-showingPill">
                Showing <b>{visibleProducts.length}</b>{" "}
                items
              </div>
            </div>
          </div>

          {/* GRID */}
          <div className="fhc-grid">
            {visibleProducts.map((p) => {
              const v = getSelectedVariant(p);
              const showPrice = v
                ? `₹${fmt(v.price)}`
                : priceRange(p);

              // const showMrp = v?.mrp
              //   ? `₹${fmt(v.mrp)}`
              //   : null;

              return (
                <article key={p.id} className="p-card">
                  <button
  type="button"
  className="p-heart"
  disabled={loadingWishlist[p.id]}
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(p.id);
  }}
>
  {isInWishlist(p.id)
    ? <FaHeart />
    : <FaRegHeart />}
</button>

                  <div className="p-imgWrap">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="p-img"
                    />
                  </div>

                  <div className="p-body">
                    <h3 className="p-title">
                      {p.title}
                    </h3>

                    <div className="p-priceRow">
                      <div className="p-price">
                        {showPrice}
                      </div>
                      {/* {showMrp && (
                        <div className="p-mrp">
                          {showMrp}
                        </div>
                      )} */}
                    </div>

                    <select
                      className="p-select"
                      value={
                        selectedSize?.[p.id] || ""
                      }
                      onChange={(e) =>
                        setSelectedSize((prev) => ({
                          ...prev,
                          [p.id]: e.target.value,
                        }))
                      }
                    >
                      <option value="" disabled>
                        Select Pack size
                      </option>
                      {p.variants.map((vv) => (
                        <option
                          key={vv.size}
                          value={vv.size}
                        >
                          {vv.size} — ₹
                          {fmt(vv.price)}
                        </option>
                      ))}
                    </select>

                   {/* ✅ qty + add */}
<div className="p-bottomRow">
  <div className="qty">
    <button
      type="button"
      className="qty-btn"
      onClick={() =>
        setProductQty(p.id, (qty?.[p.id] || 1) - 1)
      }
    >
      −
    </button>

    <input
      className="qty-input"
      value={qty?.[p.id] || 1}
      onChange={(e) =>
        setProductQty(p.id, e.target.value)
      }
      inputMode="numeric"
    />

    <button
      type="button"
      className="qty-btn"
      onClick={() =>
        setProductQty(p.id, (qty?.[p.id] || 1) + 1)
      }
    >
      +
    </button>
  </div>

  <button
  type="button"
  className="addBtn"
  disabled={loadingCart[p.id]}
  onClick={() => onAddToCart(p)}
>
  {loadingCart[p.id] ? "Adding..." : "Add to Cart"}
</button>

</div>

                  </div>
                </article>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
