import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  ArrowRight,
  Drumstick,
  Info,
  Leaf,
  Plus,
  ShieldCheck,
  Snowflake,
  Sprout,
  UtensilsCrossed,
  Wheat,
  Zap,
} from "lucide-react";
import { addToCart } from "./CartSlice";
import "./Home.css";

const featuredCombos = [
  {
    key: "home-combo-1",
    name: "Daily Curry Veg Box",
    desc: "Tomatoes (1kg), Onions (1kg), Potatoes (1kg), Coriander & Green Chillies",
    price: "₹189/box",
    priceNum: 189,
    tag: "Save 18%",
    emoji: "🧺",
    image: "/images/combo-veg-box.jpg",
  },
  {
    key: "home-combo-2",
    name: "Sunday Family Chicken Pack",
    desc: "Curry Cut Chicken (1kg) + Chicken Wings (500g), chilled & hygienically sealed",
    price: "₹379/pack",
    priceNum: 379,
    tag: "Bestseller",
    emoji: "🍗",
    image: "/images/combo-chicken-pack.jpg",
  },
  {
    key: "home-combo-3",
    name: "Green Salad & Smoothie Kit",
    desc: "Baby Spinach, Crisp Cucumber, Red Capsicum, Sweet Carrots & Mint",
    price: "₹210/kit",
    priceNum: 210,
    tag: "Morning Pick",
    emoji: "🥗",
    image: "/images/combo-salad-kit.jpg",
  },
  {
    key: "home-combo-4",
    name: "Coastal Seafood Duo",
    desc: "Cleaned Rohu Steaks (500g) + Deveined Medium Prawns (500g)",
    price: "₹520/pack",
    priceNum: 520,
    tag: "Fresh Catch",
    emoji: "🦐",
    image: "/images/combo-seafood-duo.jpg",
  },
];

const promises = [
  {
    Icon: Wheat,
    title: "Harvested at Dawn",
    text: "Leafy greens and seasonal produce leave partner farms before sunrise for peak crunch.",
  },
  {
    Icon: Snowflake,
    title: "Zero-Freeze Cold Chain",
    text: "Meats and seafood stay chilled between 0°C and 4°C from butcher block to doorstep.",
  },
  {
    Icon: Zap,
    title: "90-Minute Express Slots",
    text: "Choose morning, afternoon, or evening delivery windows that match your meal prep.",
  },
  {
    Icon: ShieldCheck,
    title: "No-Questions Replacement",
    text: "Not happy with weight or freshness? We replace or refund instantly on the spot.",
  },
];

const testimonials = [
  {
    quote:
      "The spinach and tomatoes actually taste garden-fresh, and the chicken cuts are always spotless.",
    author: "Ananya R.",
    location: "Indiranagar",
  },
  {
    quote:
      "Ordering weekly veg boxes alongside Sunday mutton saves me two separate market trips.",
    author: "Karthik M.",
    location: "HSR Layout",
  },
  {
    quote:
      "Consistent weights, neat vacuum packing, and right-on-time 7 AM delivery every weekend.",
    author: "Priya S.",
    location: "Jayanagar",
  },
];

const Home = ({ onAddToCart = () => {} }) => {
  const dispatch = useDispatch();

  const handleAddCombo = (combo) => {
    dispatch(addToCart(combo));
    onAddToCart(combo);
  };

  return (
    <main className="home">
      <section className="home__hero">
        <div className="home__hero-inner">
          <div className="home__hero-copy">
            <span className="home__badge">
              <Sprout size={15} aria-hidden="true" />
              Farm-to-Kitchen · Same-Day Delivery
            </span>
            <h1 className="home__hero-title">
              Crisp Harvests &amp; Butcher-Fresh Cuts in One Basket
            </h1>
            <p className="home__hero-text">
              Skip crowded morning markets. Shop pesticide-aware vegetables, crisp greens,
              tender poultry, mutton, and cleaned coastal seafood delivered chilled to your door.
            </p>
            <div className="home__hero-actions">
              <Link to="/veg" className="home__cta home__cta--primary">
                <Leaf size={17} aria-hidden="true" />
                Shop Fresh Veg
              </Link>
              <Link to="/nonveg" className="home__cta home__cta--secondary">
                <Drumstick size={17} aria-hidden="true" />
                Explore Non-Veg Cuts
              </Link>
              <Link to="/aboutus" className="home__cta home__cta--ghost">
                <Info size={17} aria-hidden="true" />
                Our Story
              </Link>
            </div>
          </div>

          <div className="home__hero-panel" aria-label="Today's market highlights">
            <div className="home__metric">
              <strong>6:00 AM</strong>
              <span>First farm dispatch</span>
            </div>
            <div className="home__metric">
              <strong>100%</strong>
              <span>Halal &amp; FSSAI checked</span>
            </div>
            <div className="home__metric">
              <strong>45+ Farms</strong>
              <span>Direct grower network</span>
            </div>
            <div className="home__metric">
              <strong>₹499+</strong>
              <span>Free express delivery</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home__section">
        <div className="home__container">
          <div className="home__section-head">
            <span className="home__eyebrow">Browse Aisles</span>
            <h2>Everything for Tonight’s Kitchen</h2>
            <p>Jump straight into our curated vegetable stalls or chilled butcher counter.</p>
          </div>

          <div className="home__aisles">
            <article className="home__aisle home__aisle--veg">
              <div className="home__aisle-top">
                <span className="home__aisle-icon" aria-hidden="true">
                  <Leaf size={26} />
                </span>
                <span className="home__aisle-pill">30+ Seasonal Picks</span>
              </div>
              <h3>Farm-Fresh Vegetables</h3>
              <p>
                Leafy greens, heirloom tomatoes, crunchy roots, and everyday curry staples
                picked within 24 hours of delivery.
              </p>
              <Link to="/veg" className="home__aisle-link">
                Visit Veg Market <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>

            <article className="home__aisle home__aisle--nonveg">
              <div className="home__aisle-top">
                <span className="home__aisle-icon" aria-hidden="true">
                  <UtensilsCrossed size={26} />
                </span>
                <span className="home__aisle-pill">Cut to Order</span>
              </div>
              <h3>Fresh Non-Veg &amp; Seafood</h3>
              <p>
                Antibiotic-residue-free chicken, pasture-raised mutton, and cleaned freshwater
                and coastal catch packed in vacuum trays.
              </p>
              <Link to="/nonveg" className="home__aisle-link">
                Visit Butcher &amp; Catch <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="home__section home__section--tinted">
        <div className="home__container">
          <div className="home__section-head">
            <span className="home__eyebrow">Value Combos</span>
            <h2>Today’s Curated Kitchen Boxes</h2>
            <p>Handpicked bundles built for busy weekday cooking and weekend feasts.</p>
          </div>

          <div className="home__combos">
            {featuredCombos.map((combo) => (
              <article key={combo.key} className="home__combo-card">
                <div className="home__combo-media">
                  <img
                    src={combo.image}
                    alt={combo.name}
                    className="home__combo-img"
                    loading="lazy"
                  />
                  <span className="home__combo-tag">{combo.tag}</span>
                </div>
                <div className="home__combo-body">
                  <h3>{combo.name}</h3>
                  <p className="home__combo-desc">{combo.desc}</p>
                  <div className="home__combo-foot">
                    <strong className="home__combo-price">{combo.price}</strong>
                    <button
                      type="button"
                      className="home__combo-btn"
                      onClick={() => handleAddCombo(combo)}
                    >
                      <Plus size={15} aria-hidden="true" /> Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home__section">
        <div className="home__container">
          <div className="home__section-head">
            <span className="home__eyebrow">Why GreenBasket</span>
            <h2>Built Around Freshness &amp; Hygiene</h2>
          </div>

          <div className="home__promises">
            {promises.map(({ Icon, title, text }) => (
              <article key={title} className="home__promise">
                <span className="home__promise-icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home__section home__section--reviews">
        <div className="home__container">
          <div className="home__section-head">
            <span className="home__eyebrow">Community Love</span>
            <h2>Trusted by Home Cooks Every Day</h2>
          </div>

          <div className="home__reviews">
            {testimonials.map((item) => (
              <blockquote key={item.author} className="home__review">
                <p>“{item.quote}”</p>
                <footer>
                  <strong>{item.author}</strong> · <span>{item.location}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
