import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  CheckCircle2,
  Copy,
  Drumstick,
  ExternalLink,
  Leaf,
  Minus,
  Plus,
  QrCode,
  Receipt,
  ShieldCheck,
  ShoppingBasket,
  ShoppingCart,
  Smartphone,
  Trash2,
} from "lucide-react";
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from "./CartSlice";
import "./Cart.css";

const UPI_ID = "9177122356@upi";
const MERCHANT_NAME = "GreenBasket Market";
const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 40;

const parseItemPrice = (item) => {
  if (typeof item.priceNum === "number" && !Number.isNaN(item.priceNum)) {
    return item.priceNum;
  }
  const numeric = Number(String(item.price || "0").replace(/[^\d.]/g, ""));
  return Number.isNaN(numeric) ? 0 : numeric;
};

const Cart = () => {
  const cartItems = useSelector((globalState) => globalState.cart);
  const dispatch = useDispatch();

  const [copiedUpi, setCopiedUpi] = useState(false);
  const [upiRef, setUpiRef] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(null);

  const totalQuantity = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + parseItemPrice(item) * (item.quantity || 1),
    0,
  );
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const totalPayable = subtotal + deliveryFee;
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(
    MERCHANT_NAME,
  )}&am=${totalPayable.toFixed(2)}&cu=INR&tn=${encodeURIComponent("GreenBasket Order")}`;

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      setCopiedUpi(false);
    }
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return;

    setOrderPlaced({
      orderId: `GB-${Math.floor(100000 + Math.random() * 900000)}`,
      amount: totalPayable,
      itemCount: totalQuantity,
      method: `UPI (${UPI_ID})`,
      upiRef: upiRef.trim(),
    });
    dispatch(clearCart());
    setUpiRef("");
  };

  if (orderPlaced) {
    return (
      <section className="cart" id="cart">
        <div className="cart__container">
          <div className="cart__confirmation">
            <span className="cart__confirmation-icon" aria-hidden="true">
              <CheckCircle2 size={40} />
            </span>
            <span className="cart__eyebrow">Order Confirmed</span>
            <h1>Thank You for Shopping with GreenBasket!</h1>
            <p className="cart__confirmation-sub">
              Your fresh basket ({orderPlaced.itemCount} item
              {orderPlaced.itemCount > 1 ? "s" : ""}) is being packed for dispatch.
            </p>
            <div className="cart__confirmation-details">
              <div>
                <span>Order ID</span>
                <strong>{orderPlaced.orderId}</strong>
              </div>
              <div>
                <span>Payment Option</span>
                <strong>{orderPlaced.method}</strong>
              </div>
              <div>
                <span>Total Amount</span>
                <strong>₹{orderPlaced.amount}</strong>
              </div>
              {orderPlaced.upiRef && (
                <div>
                  <span>UPI Reference</span>
                  <strong>{orderPlaced.upiRef}</strong>
                </div>
              )}
            </div>
            <div className="cart__empty-actions">
              <Link
                to="/veg"
                className="cart__action-btn cart__action-btn--green"
                onClick={() => setOrderPlaced(null)}
              >
                <Leaf size={17} aria-hidden="true" />
                Shop Veg
              </Link>
              <Link
                to="/nonveg"
                className="cart__action-btn cart__action-btn--meat"
                onClick={() => setOrderPlaced(null)}
              >
                <Drumstick size={17} aria-hidden="true" />
                Shop Non-Veg
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="cart" id="cart">
      <div className="cart__container">
        <header className="cart__header">
          <div>
            <span className="cart__eyebrow">
              <ShoppingCart size={14} aria-hidden="true" />
              Your Basket
            </span>
            <h1 className="cart__title">Shopping Cart &amp; Checkout</h1>
            <p className="cart__subtitle">
              Review your items and pay effortlessly using our UPI scanner or UPI ID.
            </p>
          </div>
          {cartItems.length > 0 && (
            <button
              type="button"
              className="cart__clear-btn"
              onClick={() => dispatch(clearCart())}
            >
              <Trash2 size={16} aria-hidden="true" />
              Clear Cart
            </button>
          )}
        </header>

        {cartItems.length === 0 ? (
          <div className="cart__empty">
            <span className="cart__empty-icon" aria-hidden="true">
              <ShoppingBasket size={42} />
            </span>
            <h2>Your basket is currently empty</h2>
            <p>
              Explore farm-fresh vegetables, chilled poultry, mutton, and coastal seafood to start
              filling your basket.
            </p>
            <div className="cart__empty-actions">
              <Link to="/veg" className="cart__action-btn cart__action-btn--green">
                <Leaf size={17} aria-hidden="true" />
                Browse Veg Market
              </Link>
              <Link to="/nonveg" className="cart__action-btn cart__action-btn--meat">
                <Drumstick size={17} aria-hidden="true" />
                Browse Non-Veg Cuts
              </Link>
            </div>
          </div>
        ) : (
          <div className="cart__layout">
            <div className="cart__items-panel">
              <div className="cart__panel-head">
                <h2>
                  <ShoppingBasket size={20} aria-hidden="true" />
                  Basket Items ({totalQuantity})
                </h2>
              </div>

              <ul className="cart__list">
                {cartItems.map((item) => {
                  const unitPrice = parseItemPrice(item);
                  const qty = item.quantity || 1;
                  const lineTotal = unitPrice * qty;

                  return (
                    <li key={item.key || item.name} className="cart__item">
                      <div className="cart__item-media">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="cart__item-img" />
                        ) : (
                          <span className="cart__item-fallback" aria-hidden="true">
                            {item.emoji || "🛒"}
                          </span>
                        )}
                      </div>

                      <div className="cart__item-info">
                        <h3>{item.name}</h3>
                        <p className="cart__item-meta">
                          {item.pack || item.desc || item.category || "Fresh Market Pick"}
                        </p>
                        <strong className="cart__item-unit">{item.price}</strong>
                      </div>

                      <div className="cart__item-controls">
                        <div className="cart__qty" aria-label={`Quantity for ${item.name}`}>
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => dispatch(decrementQuantity(item))}
                          >
                            <Minus size={14} aria-hidden="true" />
                          </button>
                          <span>{qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => dispatch(incrementQuantity(item))}
                          >
                            <Plus size={14} aria-hidden="true" />
                          </button>
                        </div>

                        <strong className="cart__item-total">₹{lineTotal}</strong>

                        <button
                          type="button"
                          className="cart__remove-btn"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => dispatch(removeFromCart(item))}
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <aside className="cart__checkout">
              <div className="cart__summary-card">
                <h2 className="cart__checkout-title">
                  <Receipt size={20} aria-hidden="true" />
                  Order Summary
                </h2>

                <div className="cart__summary-rows">
                  <div className="cart__summary-row">
                    <span>Subtotal ({totalQuantity} items)</span>
                    <strong>₹{subtotal}</strong>
                  </div>
                  <div className="cart__summary-row">
                    <span>Express Delivery</span>
                    <strong className={deliveryFee === 0 ? "is-free" : ""}>
                      {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                    </strong>
                  </div>
                  {amountToFreeDelivery > 0 && (
                    <p className="cart__delivery-hint">
                      Add ₹{amountToFreeDelivery} more for FREE express delivery.
                    </p>
                  )}
                  <div className="cart__summary-total">
                    <span>Total Payable</span>
                    <strong>₹{totalPayable}</strong>
                  </div>
                </div>
              </div>

              <div className="cart__payment-card">
                <h2 className="cart__checkout-title">
                  <ShieldCheck size={20} aria-hidden="true" />
                  Pay via UPI
                </h2>

                <div className="cart__payment-methods">
                  <div className="cart__method is-selected">
                    <span className="cart__method-icon" aria-hidden="true">
                      <QrCode size={20} />
                    </span>
                    <span className="cart__method-text">
                      <strong>
                        UPI Scanner / UPI ID
                        <span className="cart__method-badge">Instant</span>
                      </strong>
                      <small>GPay, PhonePe, Paytm, BHIM</small>
                    </span>
                  </div>
                </div>

                <div className="cart__upi-panel">
                  <div className="cart__upi-qr-wrap">
                    <div className="cart__upi-qr-box">
                      <QRCodeSVG
                        value={upiDeepLink}
                        size={176}
                        level="M"
                        bgColor="#ffffff"
                        fgColor="#18221d"
                        title={`UPI QR Code for ${UPI_ID}`}
                      />
                    </div>
                    <span className="cart__upi-scan-note">
                      <QrCode size={15} aria-hidden="true" />
                      Scan with any UPI app to pay <strong>₹{totalPayable}</strong>
                    </span>
                  </div>

                  <div className="cart__upi-id-box">
                    <div>
                      <small>UPI ID</small>
                      <strong>{UPI_ID}</strong>
                    </div>
                    <button
                      type="button"
                      className="cart__copy-btn"
                      onClick={handleCopyUpi}
                    >
                      {copiedUpi ? (
                        <>
                          <Check size={15} aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={15} aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="cart__upi-apps" aria-label="Supported UPI apps">
                    <span>GPay</span>
                    <span>PhonePe</span>
                    <span>Paytm</span>
                    <span>BHIM</span>
                  </div>

                  <a href={upiDeepLink} className="cart__upi-app-link">
                    <Smartphone size={16} aria-hidden="true" />
                    Open in UPI App
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>

                  <label className="cart__upi-ref">
                    <span>UPI Transaction / UTR ID (Optional)</span>
                    <input
                      type="text"
                      placeholder="e.g. 432198765432"
                      value={upiRef}
                      onChange={(e) => setUpiRef(e.target.value)}
                    />
                  </label>

                  <button
                    type="button"
                    className="cart__place-btn"
                    onClick={handlePlaceOrder}
                  >
                    <CheckCircle2 size={18} aria-hidden="true" />
                    I Have Paid ₹{totalPayable} · Confirm Order
                  </button>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;
