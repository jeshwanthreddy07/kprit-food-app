import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { CheckCircle2, Drumstick, Plus } from "lucide-react";
import { addToCart } from "./CartSlice";
import "./NonVeg.css";

const nonVegCategories = ["All", "Poultry", "Mutton & Lamb", "Seafood", "Ready to Cook"];

const products = [
  {
    key: "nonveg-1",
    name: "Boneless Chicken Breast Fillet",
    category: "Poultry",
    price: "₹245/pack",
    priceNum: 245,
    pack: "500 g · Skinless & Trimmed",
    tag: "Antibiotic Free",
    emoji: "🍗",
    image: "/images/nonveg-chicken-breast.jpg",
  },
  {
    key: "nonveg-2",
    name: "Country Chicken Curry Cut",
    category: "Poultry",
    price: "₹290/pack",
    priceNum: 290,
    pack: "750 g · Bone-in Medium Pieces",
    tag: "Farm Raised",
    emoji: "🍖",
    image: "/images/nonveg-country-chicken.jpg",
  },
  {
    key: "nonveg-3",
    name: "Tender Goat Curry Cut",
    category: "Mutton & Lamb",
    price: "₹780/pack",
    priceNum: 780,
    pack: "500 g · Shoulder & Rib Mix",
    tag: "Young & Tender",
    emoji: "🥩",
    image: "/images/nonveg-goat-curry.jpg",
  },
  {
    key: "nonveg-4",
    name: "Mutton Keema (Fine Mince)",
    category: "Mutton & Lamb",
    price: "₹820/pack",
    priceNum: 820,
    pack: "500 g · Low Fat Trim",
    tag: "Freshly Ground",
    emoji: "🍲",
    image: "/images/nonveg-mutton-keema.jpg",
  },
  {
    key: "nonveg-5",
    name: "Rohu Steaks (Bengali Cut)",
    category: "Seafood",
    price: "₹295/pack",
    priceNum: 295,
    pack: "500 g · Descaled & Gutted",
    tag: "Freshwater Catch",
    emoji: "🐟",
    image: "/images/nonveg-rohu-steaks.jpg",
  },
  {
    key: "nonveg-6",
    name: "Medium Sea Prawns",
    category: "Seafood",
    price: "₹460/pack",
    priceNum: 460,
    pack: "400 g · Peeled & Deveined",
    tag: "Coastal Catch",
    emoji: "🦐",
    image: "/images/nonveg-sea-prawns.jpg",
  },
  {
    key: "nonveg-7",
    name: "Smoky Peri-Peri Chicken Wings",
    category: "Ready to Cook",
    price: "₹265/pack",
    priceNum: 265,
    pack: "450 g · Chef Marinated",
    tag: "Pan or Grill",
    emoji: "🔥",
    image: "/images/nonveg-peri-wings.jpg",
  },
  {
    key: "nonveg-8",
    name: "Malabar Pepper Chicken Tikka",
    category: "Ready to Cook",
    price: "₹310/pack",
    priceNum: 310,
    pack: "450 g · Zero Preservatives",
    tag: "15-Min Cook",
    emoji: "🍢",
    image: "/images/nonveg-pepper-tikka.jpg",
  },
];

const NonVeg = ({ onAddToCart = () => {} }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const dispatch = useDispatch();

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <section className="nonveg" id="nonveg">
      <div className="nonveg__container">
        <header className="nonveg__banner">
          <div>
            <span className="nonveg__eyebrow">
              <Drumstick size={14} aria-hidden="true" />
              Butcher &amp; Cold-Chain Catch
            </span>
            <h1 className="nonveg__title">Fresh Non-Veg, Poultry &amp; Seafood</h1>
            <p className="nonveg__subtitle">
              Cut to order inside temperature-controlled rooms, vacuum-sealed, and delivered chilled at 0°C–4°C.
            </p>
          </div>
          <div className="nonveg__highlights">
            <span><CheckCircle2 size={16} aria-hidden="true" /> Never frozen, always chilled</span>
            <span><CheckCircle2 size={16} aria-hidden="true" /> 150+ quality &amp; hygiene checks</span>
            <span><CheckCircle2 size={16} aria-hidden="true" /> Net weight after cleaning</span>
          </div>
        </header>

        <div className="nonveg__filters" role="tablist" aria-label="Non-Veg categories">
          {nonVegCategories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`nonveg__filter-btn ${selectedCategory === category ? "is-active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="nonveg__grid">
          {filteredProducts.map((item) => (
            <article key={item.key} className="nonveg__card">
              <div className="nonveg__media">
                <img
                  src={item.image}
                  alt={item.name}
                  className="nonveg__img"
                  loading="lazy"
                />
                <span className="nonveg__tag">{item.tag}</span>
              </div>
              <div className="nonveg__body">
                <span className="nonveg__cat">{item.category}</span>
                <h2 className="nonveg__name">{item.name}</h2>
                <p className="nonveg__pack">{item.pack}</p>
                <div className="nonveg__card-foot">
                  <p className="nonveg__price">{item.price}</p>
                  <button
                    type="button"
                    className="nonveg__btn"
                    onClick={() => {
                      dispatch(addToCart(item));
                      onAddToCart(item);
                    }}
                  >
                    <Plus size={15} aria-hidden="true" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NonVeg;
