import { useState } from "react";
import "./ShoppingCart.css";

const ShoppingCart = () => {
  const [products] = useState([
    { id: 1, name: "Wireless Headphones", price: 1499, category: "Electronics" },
    { id: 2, name: "Canvas Tote Bag", price: 499, category: "Accessories" },
    { id: 3, name: "Ceramic Mug", price: 299, category: "Home" },
    { id: 4, name: "Notebook Set", price: 399, category: "Stationery" },
  ]);

  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, delta) => {
    const updated = cart
      .map((item) =>
        item.id === id ? { ...item, qty: item.qty + delta } : item
      )
      .filter((item) => item.qty > 0);
    setCart(updated);
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setDiscountRate(0);
    setCouponMessage("");
  };

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === "PINK10") {
      setDiscountRate(0.1);
      setCouponMessage("10% discount applied!");
    } else if (code === "SAVE20") {
      setDiscountRate(0.2);
      setCouponMessage("20% discount applied!");
    } else {
      setDiscountRate(0);
      setCouponMessage("Invalid code. Try PINK10 or SAVE20.");
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = Math.round(subtotal * discountRate);
  const finalTotal = subtotal - discountAmount;

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>
      <p>Add items, adjust quantities, and apply a promo code.</p>

      <div className="cart-summary-bar">
        <span>Items in Cart: {totalItems}</span>
        <span>Subtotal: ₹{subtotal}</span>
        <span>Discount: -₹{discountAmount}</span>
        <strong>Total: ₹{finalTotal}</strong>
      </div>

      <div className="cart-layout">
        <div className="products-section">
          <h2>Products</h2>
          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <span className="category-tag">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="price">₹{product.price}</p>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <div className="cart-header">
            <h2>Your Cart</h2>
            {cart.length > 0 && (
              <button className="secondary-btn" onClick={clearCart}>
                Clear
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <p className="empty-msg">Your cart is empty.</p>
          ) : (
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div>
                    <h4>{item.name}</h4>
                    <p>
                      ₹{item.price} × {item.qty} = ₹{item.price * item.qty}
                    </p>
                  </div>
                  <div className="qty-controls">
                    <button onClick={() => updateQty(item.id, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)}>+</button>
                    <button onClick={() => removeItem(item.id)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="coupon-box">
            <input
              type="text"
              placeholder="Coupon (PINK10 / SAVE20)"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
            />
            <button onClick={applyCoupon}>Apply</button>
            {couponMessage && <p className="coupon-msg">{couponMessage}</p>}
          </div>

          <div className="checkout-box">
            <p>Subtotal: ₹{subtotal}</p>
            <p>Discount: -₹{discountAmount}</p>
            <h3>Grand Total: ₹{finalTotal}</h3>
            <button
              disabled={cart.length === 0}
              onClick={() =>
                alert(`Order placed for ₹${finalTotal}! Thank you.`)
              }
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;