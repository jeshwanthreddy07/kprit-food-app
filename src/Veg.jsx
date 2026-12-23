import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { CheckCircle2, Leaf, Plus } from "lucide-react";
import { addToCart } from "./CartSlice";
import "./Veg.css";

const vegCategories = ["All", "Leafy Greens", "Everyday Staples", "Exotic & Salad", "Herbs & Roots"];

const products = [
  {
    key: "veg-1",
    name: "Vine-Ripened Organic Tomatoes",
    category: "Everyday Staples",
    price: "₹64/kg",
    priceNum: 64,
    pack: "1 kg · Chickballapur Farm",
    tag: "Harvested Today",
    emoji: "🍅",
    image: "/images/veg-tomatoes.jpg",
  },
  {
    key: "veg-2",
    name: "Tender Baby Spinach (Palak)",
    category: "Leafy Greens",
    price: "₹38/bunch",
    priceNum: 38,
    pack: "250 g · Triple Washed",
    tag: "Iron Rich",
    emoji: "🥬",
    image: "/images/veg-spinach.jpg",
  },
  {
    key: "veg-3",
    name: "Crisp Red & Yellow Bell Peppers",
    category: "Exotic & Salad",
    price: "₹95/pack",
    priceNum: 95,
    pack: "400 g · Hydroponic",
    tag: "Crunchy Sweet",
    emoji: "🫑",
    image: "/images/veg-peppers.jpg",
  },
  {
    key: "veg-4",
    name: "Ooty Sweet Carrots",
    category: "Herbs & Roots",
    price: "₹54/kg",
    priceNum: 54,
    pack: "1 kg · Soil-Free Wash",
    tag: "Juicy & Sweet",
    emoji: "🥕",
    image: "/images/veg-carrots.jpg",
  },
  {
    key: "veg-5",
    name: "Fresh Broccoli Florets",
    category: "Exotic & Salad",
    price: "₹78/piece",
    priceNum: 78,
    pack: "350 g · Chilled Pack",
    tag: "High Fiber",
    emoji: "🥦",
    image: "/images/veg-broccoli.jpg",
  },
  {
    key: "veg-6",
    name: "Nasik Red Onions",
    category: "Everyday Staples",
    price: "₹46/kg",
    priceNum: 46,
    pack: "1 kg · Dry Cured",
    tag: "Kitchen Essential",
    emoji: "🧅",
    image: "/images/veg-onions.jpg",
  },
  {
    key: "veg-7",
    name: "Desi Coriander & Mint Combo",
    category: "Herbs & Roots",
    price: "₹32/combo",
    priceNum: 32,
    pack: "200 g · Root Intact",
    tag: "Aromatic",
    emoji: "🌿",
    image: "/images/veg-herbs.jpg",
  },
  {
    key: "veg-8",
    name: "Crisp English Cucumber",
    category: "Leafy Greens",
    price: "₹48/pack",
    priceNum: 48,
    pack: "500 g · Seedless",
    tag: "Salad Ready",
    emoji: "🥒",
    image: "/images/veg-cucumber.jpg",
  },
];

const Veg = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const dispatch = useDispatch();

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <section className="veg" id="veg">
      <div className="veg__container">
        <header className="veg__banner">
          <div>
            <span className="veg__eyebrow">
              <Leaf size={14} aria-hidden="true" />
              Fresh Produce Aisle
            </span>
            <h1 className="veg__title">Farm-Fresh Vegetables &amp; Greens</h1>
            <p className="veg__subtitle">
              Picked before dawn from partner growers, gently washed, and packed without wax coatings.
            </p>
          </div>
          <div className="veg__highlights">
            <span><CheckCircle2 size={16} aria-hidden="true" /> Zero artificial ripening</span>
            <span><CheckCircle2 size={16} aria-hidden="true" /> Morning farm dispatch</span>
            <span><CheckCircle2 size={16} aria-hidden="true" /> Exact digital weight</span>
          </div>
        </header>

        <div className="veg__filters" role="tablist" aria-label="Vegetable categories">
          {vegCategories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`veg__filter-btn ${selectedCategory === category ? "is-active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="veg__grid">
          {filteredProducts.map((item) => (
            <article key={item.key} className="veg__card">
              <div className="veg__media">
                <img
                  src={item.image}
                  alt={item.name}
                  className="veg__img"
                  loading="lazy"
                />
                <span className="veg__tag">{item.tag}</span>
              </div>
              <div className="veg__body">
                <span className="veg__cat">{item.category}</span>
                <h2 className="veg__name">{item.name}</h2>
                <p className="veg__pack">{item.pack}</p>
                <div className="veg__card-foot">
                  <p className="veg__price">{item.price}</p>
                  <button
                    type="button"
                    className="veg__btn"
                    onClick={() => {
                      dispatch(addToCart(item));
                      onAddToCart?.(item);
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

export default Veg;
