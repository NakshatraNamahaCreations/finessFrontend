import React, { useMemo, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import axios from "axios";
import "./LaundryAndFabric.css";

const USER_ID = "65f12c3c1a2b3c4d5e6f7890";

const MAIN_CATEGORY_NAME = "Toilet & Bathroom Cleaners";

export default function LaundryAndFabric() {
const [wishlist, setWishlist] = useState([]);
const [loadingWishlist, setLoadingWishlist] = useState({});
const [loadingCart, setLoadingCart] = useState({});

  const location = useLocation();

  /* ================= STATES ================= */

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [activeType, setActiveType] = useState("all");
  const [sortBy, setSortBy] = useState("popular");

  const [selectedSize, setSelectedSize] = useState({});
  const [qty, setQty] = useState({});

  /* ================= FETCH DATA ================= */

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
  try {

    const catRes = await axios.get(
      "http://localhost:5000/api/categories"
    );

    const allCategories = catRes.data;
    setCategories(allCategories);

    const subCategories = allCategories.filter(
      (c) => c.parentCategory?.name === MAIN_CATEGORY_NAME
    );

    const subCategoryIds = subCategories.map(c => c._id);

    const prodRes = await axios.get(
      "http://localhost:5000/api/products"
    );

    const formatted = prodRes.data
      .filter(p =>
        subCategoryIds.includes(p.category?._id)
      )
      .map(p => ({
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
      }));

    setProducts(formatted);

    /* ✅ FETCH WISHLIST HERE */
    const wishRes = await axios.get(
      `http://localhost:5000/api/wishlist/${USER_ID}`
    );

    setWishlist(
  wishRes.data.filter(w => w && w.productId)
);


    const initQty = {};
    formatted.forEach(p => {
      initQty[p.id] = 1;
    });
    setQty(initQty);

  } catch (err) {
    console.log(err);
  }
};


  /* ================= SIDEBAR ================= */

  const sidebar = useMemo(() => {

    const subCats = categories.filter(
      (c) => c.parentCategory?.name === MAIN_CATEGORY_NAME
    );

    return {
      title: "Category",
      groupTitle: MAIN_CATEGORY_NAME,
      items: subCats.map(cat => ({
        slug: cat._id,
        label: cat.name,
        count: products.filter(p => p.slug === cat._id).length,
        to: `/laundry-fabric-care?type=${cat._id}`,
      })),
    };

  }, [categories, products]);

  /* ================= URL FILTER ================= */

  const getFilterFromUrl = () => {
    const params = new URLSearchParams(location.search);
    return params.get("type") || "all";
  };

  useEffect(() => {
    setActiveType(getFilterFromUrl());
  }, [location.search]);

  /* ================= FILTER PRODUCTS ================= */

  const filteredProducts = useMemo(() => {
    if (activeType === "all") return products;
    return products.filter(p => p.slug === activeType);
  }, [products, activeType]);

  /* ================= SORT ================= */

  const finalProducts = useMemo(() => {

    const arr = [...filteredProducts];

    if (sortBy === "price_low") {
      arr.sort((a, b) =>
        Math.min(...a.variants.map(x => x.price)) -
        Math.min(...b.variants.map(x => x.price))
      );
    }

    if (sortBy === "price_high") {
      arr.sort((a, b) =>
        Math.max(...b.variants.map(x => x.price)) -
        Math.max(...a.variants.map(x => x.price))
      );
    }

    return arr;

  }, [filteredProducts, sortBy]);

  /* ================= HELPERS ================= */

  const formatINR = (n) =>
    `Rs.${Number(n || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const getRangeText = (variants) => {
    const prices = variants.map(v => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);

    return min === max
      ? formatINR(min)
      : `${formatINR(min)} - ${formatINR(max)}`;
  };

  const getSelectedPrice = (p) => {
    const size = selectedSize[p.id];
    const found = p.variants.find(v => v.size === size);
    return found?.price;
  };

  const setProductQty = (id, next) => {
    const safe = Math.max(1, Number(next || 1));
    setQty(prev => ({ ...prev, [id]: safe }));
  };

  const onAddToCart = async (p) => {
  try {
    const size = selectedSize[p.id];
    const quantity = Number(qty[p.id] || 1);

    if (!size) {
      alert("Please select pack size");
      return;
    }

    setLoadingCart(prev => ({ ...prev, [p.id]: true }));

    await axios.post(
      "http://localhost:5000/api/cart/add",
      {
        userId: USER_ID,
        productId: p.id,
        quantity,
        packSize: size
      }
    );

    alert("Added to cart successfully");

  } catch (err) {
    console.log(err);
  } finally {
    setLoadingCart(prev => ({ ...prev, [p.id]: false }));
  }
};


const isInWishlist = (productId) => {
  return wishlist.some(
    (w) =>
      w &&
      w.productId &&
      (
        w.productId._id === productId ||
        w.productId === productId
      )
  );
};





const toggleWishlist = async (productId) => {
  try {

    // find by productId safely
    const existing = wishlist.find(
      w => w.productId?._id === productId
    );

    // REMOVE
    if (existing) {

      await axios.delete(
        `http://localhost:5000/api/wishlist/${existing._id}`
      );

      setWishlist(prev =>
        prev.filter(
          w => w.productId?._id !== productId
        )
      );

      return;
    }

    // ADD
    const res = await axios.post(
      "http://localhost:5000/api/wishlist/add",
      {
        userId: USER_ID,
        productId
      }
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
  }
};



  /* ================= UI ================= */

  return (
    <section className="laf-page">
      <div className="laf-wrap">

        {/* LEFT SIDEBAR */}
        <aside className="laf-side">
          <div className="laf-sideCard">

            <div className="laf-sideTop">
              <div className="laf-sideTitle">{sidebar.title}</div>
              <div className="laf-sideChevron">▲</div>
            </div>

            <div className="laf-sideBody">

              <div className="laf-groupTitle">
                {sidebar.groupTitle}
              </div>

              <Link
                to="/laundry-fabric-care"
                className={`laf-link ${activeType === "all" ? "active" : ""}`}
              >
                <span className="laf-linkText">All Products</span>
                <span className="laf-count">{products.length}</span>
              </Link>

              <div className="laf-links">
                {sidebar.items.map((it) => (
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

        {/* RIGHT SIDE */}
        <main className="fh-content">

          <div className="fh-topRow">
            {/* <div>
              <h1 className="fh-title">
                Toilet & Bathroom Cleaners
              </h1>
            </div> */}

            <div>
              <h1 className="fh-title">
                  Toilet & Bathroom Cleaners
              </h1>
              <p className="fh-subtitle">
                Curated essentials that clean with purpose —
                refined routines, elevated.
              </p>
            </div>

            <div className="fh-sortWrap">
              <span className="fh-sortLabel">Sort by :</span>

              <select
                className="fh-sortSelect"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="popular">Most Popular</option>
                <option value="price_low">Price Low to High</option>
                <option value="price_high">Price High to Low</option>
              </select>

              <div className="fh-showingPill">
                Showing <b>{finalProducts.length}</b> items
              </div>
            </div>
          </div>

          {/* GRID */}
          <div className="fhc-grid">
            {finalProducts.map((p) => {

              const selectedPrice = getSelectedPrice(p);
              const showPrice = selectedPrice
                ? formatINR(selectedPrice)
                : getRangeText(p.variants);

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
    : <FaRegHeart />
  }
</button>


                  <div className="p-imgWrap">
                    <img src={p.img} alt={p.name} className="p-img" />
                  </div>

                  <div className="p-body">

                    <h3 className="p-title">{p.name}</h3>

                    <div className="p-priceRow">
                      <div className="p-price">{showPrice}</div>
                    </div>

                    <select
                      className="p-select"
                      value={selectedSize?.[p.id] || ""}
                      onChange={(e) =>
                        setSelectedSize(prev => ({
                          ...prev,
                          [p.id]: e.target.value
                        }))
                      }
                    >
                      <option value="" disabled>
                        Select Pack size
                      </option>

                      {p.variants.map((vv) => (
                        <option key={vv.size} value={vv.size}>
                          {vv.size} — {formatINR(vv.price)}
                        </option>
                      ))}
                    </select>

                 <div className="p-bottomRow">

  <div className="qty">
    <button
      type="button"
      className="qty-btn"
      onClick={() =>
        setProductQty(p.id, (qty?.[p.id] || 1) - 1)
      }
    >−</button>

    <input
      className="qty-input"
      value={qty?.[p.id] || 1}
      onChange={(e) =>
        setProductQty(p.id, e.target.value)
      }
    />

    <button
      type="button"
      className="qty-btn"
      onClick={() =>
        setProductQty(p.id, (qty?.[p.id] || 1) + 1)
      }
    >+</button>
  </div>

  {/* ✅ UPDATE HERE */}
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
    </section>
  );
}
