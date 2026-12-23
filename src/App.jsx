import { useEffect, useState } from "react";
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  CheckCircle2,
  Drumstick,
  Home as HomeIcon,
  Info,
  Leaf,
  ShoppingBasket,
  ShoppingCart,
} from "lucide-react";
import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import Register from "./Register";
import Login from "./Login";
import "./App.css";

const CURRENT_YEAR = new Date().getFullYear();

function App() {
  const cartItems = useSelector((globalState) => globalState.cart);
  const totalCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(""), 2400);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleAddToCartNotice = (item) => {
    if (item?.name) {
      setToastMessage(`${item.name} added to cart`);
    }
  };
  let user = JSON.parse(localStorage.getItem("loggedInUser"));


  let logoutLogics = () =>{
     // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <div className="top-announcement">
          Free express delivery on orders ₹499+ · Pay seamlessly via UPI (9177122356@upi)
        </div>

        <header className="top-header">
          <div className="top-header__inner">
            <Link to="/home" className="brand">
              <span className="brand__mark" aria-hidden="true">
                <ShoppingBasket size={20} />
              </span>
              <span className="brand__text">
                <strong>GreenBasket</strong>
                <small>Fresh Veg &amp; Cuts</small>
              </span>
            </Link>

            <nav className="top-nav" aria-label="Main navigation">
              <NavLink
                to="/home"
                className={({ isActive }) => `top-nav__link ${isActive ? "is-active" : ""}`}
              >
                <HomeIcon size={17} aria-hidden="true" />
                <span>Home</span>
              </NavLink>

              <NavLink
                to="/veg"
                className={({ isActive }) => `top-nav__link ${isActive ? "is-active" : ""}`}
              >
                <Leaf size={17} aria-hidden="true" />
                <span>Veg</span>
              </NavLink>

              <NavLink
                to="/nonveg"
                className={({ isActive }) => `top-nav__link ${isActive ? "is-active" : ""}`}
              >
                <Drumstick size={17} aria-hidden="true" />
                <span>NonVeg</span>
              </NavLink>
              <NavLink
               to="/register"
               className={({ isActive }) =>`top-nav__link ${isActive ? "is-active" : ""}` }
               >Register</NavLink>

              <NavLink
                to="/aboutus"
                className={({ isActive }) => `top-nav__link ${isActive ? "is-active" : ""}`}
              >
                <Info size={17} aria-hidden="true" />
                <span>About Us</span>
              </NavLink>

              <NavLink
                to="/cart"
                className={({ isActive }) => `cart-trigger ${isActive ? "is-active" : ""}`}
              >
                <ShoppingCart size={17} aria-hidden="true" />
                <span>Cart</span>
                <span className="cart-trigger__count">{totalCount}</span>
              </NavLink>
              {user ? (
              <>
                <span>Welcome {user.email)}</span>
		           <button onClick={logoutLogics}>Logout</button>
               </>
            ):  (
            <Link to="/login" className="nav-link">
              <span>Login</span>
            </Link>
            )}
            </nav>
          </div>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCartNotice} />} />
            <Route path="/home" element={<Home onAddToCart={handleAddToCartNotice} />} />
            <Route path="/veg" element={<Veg onAddToCart={handleAddToCartNotice} />} />
            <Route path="/nonveg" element={<NonVeg onAddToCart={handleAddToCartNotice} />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/register" element={<Register />}/>
            <Route path="/login" element={<Login />}/>
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <div className="site-footer__inner">
            <div>
              <strong className="site-footer__brand">GreenBasket Market</strong>
              <p className="site-footer__desc">
                Farm-fresh vegetables, chilled poultry, mutton, and coastal seafood delivered daily.
              </p>
            </div>
            <div className="site-footer__links">
              <Link to="/home">Home</Link>
              <Link to="/veg">Veg</Link>
              <Link to="/nonveg">NonVeg</Link>
              <Link to="/aboutus">About Us</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/register">Register</Link>
            </div>
            <p className="site-footer__meta">
              © {CURRENT_YEAR} GreenBasket Market · UPI Payments accepted at 9177122356@upi
            </p>
          </div>
        </footer>

        {toastMessage && (
          <div className="cart-toast" role="status" aria-live="polite">
            <CheckCircle2 size={17} aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;