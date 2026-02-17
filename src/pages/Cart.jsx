import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Cart.css";

const USER_ID = "65f12c3c1a2b3c4d5e6f7890";

export default function Cart() {

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/cart/${USER_ID}`
    );
    setCartItems(res.data);
  };

  const removeItem = async (id) => {
    await axios.delete(`http://localhost:5000/api/cart/${id}`);
    setCartItems(prev => prev.filter(i => i._id !== id));
  };

  /* ================= HELPERS ================= */

  const formatINR = (n) =>
    `Rs.${Number(n || 0).toLocaleString("en-IN")}`;

  const getPrice = (item) => {
    const variant = item.productId?.variants?.find(
      v => `${v.quantity} ${v.unit}` === item.packSize
    );
    return variant?.price || 0;
  };

  const getItemTotal = (item) =>
    getPrice(item) * item.quantity;

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + getItemTotal(item),
    0
  );

  /* ================= UI ================= */

  return (
    <section className="cart-page">

      <div className="cart-container">

        {/* LEFT SIDE */}
        <div className="cart-left">

          <h1 className="cart-title">My Cart</h1>

          {cartItems.map(item => {

            const price = getPrice(item);
            const itemTotal = getItemTotal(item);

            return (
              <div key={item._id} className="cart-card">

                <img
                  src={`http://localhost:5000${item.productId?.images?.[0]}`}
                  alt=""
                  className="cart-img"
                />

                <div className="cart-info">
                  <h3>{item.productId?.productName}</h3>

                  <p>Pack Size: {item.packSize}</p>

                  <div className="cart-priceRow">
                    <span>{formatINR(price)}</span>
                    <span>×</span>
                    <span>{item.quantity}</span>
                  </div>

                  <div className="cart-subtotal">
                    Item Total: {formatINR(itemTotal)}
                  </div>
                </div>

                <button
                  className="cart-remove"
                  onClick={() => removeItem(item._id)}
                >
                  Remove
                </button>

              </div>
            );
          })}

        </div>

        {/* RIGHT SIDE SUMMARY */}
        <div className="cart-summary">

          <h3>Price Details</h3>

          <div className="summary-row">
            <span>Items ({cartItems.length})</span>
            <span>{formatINR(totalAmount)}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span className="free">Free</span>
          </div>

          <hr />

          <div className="summary-total">
            <span>Total Amount</span>
            <span>{formatINR(totalAmount)}</span>
          </div>

          <button className="checkout-btn">
            Proceed to Checkout
          </button>

        </div>

      </div>

    </section>
  );
}
