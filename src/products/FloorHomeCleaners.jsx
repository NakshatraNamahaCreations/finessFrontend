import React, { useMemo, useState, useEffect } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import "./FloorHomeCleaners.css";
import axios from "axios";
const USER_ID = "65f12c3c1a2b3c4d5e6f7890";


export default function FloorHomeCleaners() {

  /* ================= STATE ================= */
const [wishlist, setWishlist] = useState([]);
const [loadingWishlist, setLoadingWishlist] = useState({});
const [loadingCart, setLoadingCart] = useState({});

  const [rawProducts, setRawProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [activeCategoryKey, setActiveCategoryKey] = useState("all");
  const [sortBy, setSortBy] = useState("popular");

  const [selectedSize, setSelectedSize] = useState({});
  const [qty, setQty] = useState({});

  /* ================= FETCH DATA ================= */

 useEffect(() => {
  fetchProducts();
  fetchCategories();
  fetchWishlist();
}, []);


  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products"
      );

      const formatted = res.data.map((p) => ({
        id: p._id,
        categoryKey: p.category?._id,
        categoryName: p.category?.name,
        tag: null,
       image: p.images?.length
  ? `http://localhost:5000${p.images[0]}`
  : "",

        title: p.productName,

        variants: p.variants.map((v) => ({
          size: `${v.quantity} ${v.unit}`,

          price: v.price,
          mrp: v.discountPrice || v.price,
        })),
      }));

      setRawProducts(formatted);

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


  const fetchCategories = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/categories"
      );

      setCategories(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  /* ================= FILTER + SORT ================= */

 const products = useMemo(() => {
  try {
    let list = [...rawProducts];

    // ✅ remove empty / invalid products
    list = list.filter(
      (p) =>
        p &&
        p.title &&
        p.image &&
        p.variants &&
        p.variants.length > 0
    );

    if (activeCategoryKey !== "all") {
      list = list.filter(
        (p) => p.categoryKey === activeCategoryKey
      );
    }

    if (sortBy === "price_low") {
      list.sort((a, b) => minPrice(a) - minPrice(b));
    } else if (sortBy === "price_high") {
      list.sort((a, b) => minPrice(b) - minPrice(a));
    }

    return list;
  } catch (e) {
    return [];
  }
}, [rawProducts, activeCategoryKey, sortBy]);


  /* ================= HELPERS ================= */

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
    return Math.min(...prod.variants.map(v => v.price || 0));
  }

  function fmt(n) {
    return Number(n).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function priceRange(prod) {
    const prices = prod.variants.map(v => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);

    return min === max
  ? `₹${fmt(min)}`
  : `₹${fmt(min)} - ₹${fmt(max)}`;

  }

  function getSelectedVariant(prod) {
    const s = selectedSize?.[prod.id];
    return prod.variants.find(v => v.size === s);
  }

  function setProductQty(id, next) {
    const safe = Math.max(1, Math.min(99, Number(next || 1)));
    setQty(prev => ({ ...prev, [id]: safe }));
  }

  const onAddToCart = async (prod) => {
  try {
    const v = getSelectedVariant(prod);
    const quantity = qty?.[prod.id] || 1;

    if (!v) {
      alert("Please select pack size");
      return;
    }

    setLoadingCart(prev => ({
      ...prev,
      [prod.id]: true
    }));

    await axios.post(
      "http://localhost:5000/api/cart/add",
      {
        userId: USER_ID,
        productId: prod.id,
        quantity,
        packSize: v.size
      }
    );

    alert("Added to cart");

  } catch (err) {
    console.log(err);
  } finally {
    setLoadingCart(prev => ({
      ...prev,
      [prod.id]: false
    }));
  }
};




  return (
    <section className="fhc-page">
      {/* top bar like screenshot */}
      <div className="fhc-top">
        <div className="fhc-breadcrumb">
          <span>Home</span>
          <span className="sep">/</span>
          <span className="active">Floor &amp; Home Cleaners</span>
        </div>

        <div className="fhc-sort">
          <span className="sort-label">Sort by :</span>
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => {
              try {
                setSortBy(e.target.value);
              } catch (err) {}
            }}
          >
            <option value="popular">Most Popular</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="fhc-layout">
        {/* LEFT SIDEBAR */}
        <aside className="fhc-sidebar">
          <div className="side-card">
            <div className="side-title">Category</div>

            <button
className={`side-pill ${activeCategoryKey === "all" ? "active" : ""}`}

  onClick={() => setActiveCategoryKey("all")}
>
  All Products
  <span className="side-count">{rawProducts.length}</span>
</button>

{categories
  .filter(cat =>
    rawProducts.some(p => p.categoryKey === cat._id)
  )
  .map(cat => {

  const count = rawProducts.filter(
    p => p.categoryKey === cat._id
  ).length;

  return (
    <button
      key={cat._id}
      className={`side-link ${
        activeCategoryKey === cat._id ? "active" : ""
      }`}
      onClick={() => setActiveCategoryKey(cat._id)}
    >
      <span className="dot" />
      <span className="txt">{cat.name}</span>
      <span className="count">{count}</span>
    </button>
  );
})}

            
          </div>

          {/* small premium note */}
          <div className="side-note">
            <div className="note-badge">FINESSE TIP</div>
            <div className="note-title">Pick a fragrance that matches your mood</div>
            <div className="note-sub">Lavender for calm • Mandarin for fresh energy</div>
          </div>
        </aside>

        {/* RIGHT PRODUCTS */}
        <main className="fhc-main">
          <div className="fhc-headingRow">
            <div>
              <h1 className="fhc-title">Floor &amp; Home Cleaners</h1>
              <p className="fhc-sub">
                Curated essentials that clean with purpose — refined routines, elevated.
              </p>
            </div>

            <div className="fhc-chip">
              Showing <b>{products.length}</b> items
            </div>
          </div>

          <div className="fhc-grid">
            {products.map((p) => {
              const v = getSelectedVariant(p);
              const showPrice = v ? `₹${fmt(v.price)}` : priceRange(p);
const showMrp = v?.mrp ? `₹${fmt(v.mrp)}` : null;


              const isSale =
                !!v && Number(v.mrp || 0) > Number(v.price || 0);

              const discountPct =
                isSale ? Math.round(((v.mrp - v.price) / v.mrp) * 100) : 0;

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
                  {p.tag ? (
  <span className={`p-tag ${p.tag === "Sale" ? "sale" : ""}`}>
    {p.tag}
  </span>
) : null}
                    {isSale && discountPct > 0 ? (
                      <span className="p-off">-{discountPct}%</span>
                    ) : null}

                    <img src={p.image} alt={p.title} className="p-img" loading="lazy" />
                  </div>

                  <div className="p-body">
                    <h3 className="p-title">{p.title}</h3>

                    <div className="p-priceRow">
                      <div className="p-price">{showPrice}</div>
                      {showMrp ? <div className="p-mrp">{showMrp}</div> : null}
                    </div>

                    <div className="p-controls">
                      {/* ✅ pack size */}
                      <div className="p-selectWrap">
                        <select
                          className="p-select"
                          value={selectedSize?.[p.id] || ""}
                          onChange={(e) => {
                            try {
                              setSelectedSize((prev) => ({
                                ...prev,
                                [p.id]: e.target.value,
                              }));
                            } catch (err) {}
                          }}
                        >
                          <option value="" disabled>
                            Select Pack size
                          </option>
                          {p.variants.map((vv) => (
                            <option key={vv.size} value={vv.size}>
                              {vv.size} — ₹{fmt(vv.price)}
                            </option>
                          ))}
                        </select>
                        <span className="p-selectGlow" />
                      </div>

                      {/* ✅ qty + add */}
                      <div className="p-bottomRow">
                        <div className="qty">
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => {
                              try {
                                setProductQty(p.id, (qty?.[p.id] || 1) - 1);
                              } catch (e) {}
                            }}
                          >
                            −
                          </button>
                          <input
                            className="qty-input"
                            value={qty?.[p.id] || 1}
                            onChange={(e) => {
                              try {
                                setProductQty(p.id, e.target.value);
                              } catch (err) {}
                            }}
                            inputMode="numeric"
                          />
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => {
                              try {
                                setProductQty(p.id, (qty?.[p.id] || 1) + 1);
                              } catch (e) {}
                            }}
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

                    <div className="p-meta">
                      <span>Plant-based</span>
                      <span>Non-toxic</span>
                      <span>Pet-safe</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      </div>
    </section>
  );
}