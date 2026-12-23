import React from "react";
import { Link } from "react-router-dom";
import { Drumstick, FlaskConical, Info, Leaf, PackageCheck, Sprout } from "lucide-react";
import "./AboutUs.css";

const stats = [
  { value: "18,500+", label: "Monthly Households" },
  { value: "45+", label: "Partner Farms & Harbors" },
  { value: "0°C–4°C", label: "Chilled Cold Chain" },
  { value: "90 Min", label: "Average Express Delivery" },
];

const values = [
  {
    Icon: Sprout,
    title: "Direct Grower Partnerships",
    text: "We buy straight from small-holder farms across Karnataka, Tamil Nadu, and Maharashtra—paying fair farm-gate prices without middlemen.",
  },
  {
    Icon: FlaskConical,
    title: "FSSAI & Residue Tested",
    text: "Every batch of produce is screened for chemical residue, and all poultry and mutton lots are certified antibiotic-residue free.",
  },
  {
    Icon: PackageCheck,
    title: "Eco-Minded Packaging",
    text: "Vegetables arrive in breathable kraft crates while non-veg cuts travel in leak-proof, food-grade vacuum trays.",
  },
];

const journeySteps = [
  {
    step: "01",
    title: "4:30 AM Harvest & Catch",
    text: "Greens are picked at sunrise and coastal seafood is sourced from morning harbor auctions.",
  },
  {
    step: "02",
    title: "6:00 AM Wash & Custom Trim",
    text: "Produce is ozone-washed; meats are trimmed to order inside temperature-controlled rooms.",
  },
  {
    step: "03",
    title: "7:30 AM Chilled Dispatch",
    text: "Insulated delivery vans and electric riders bring your basket straight to your doorstep.",
  },
];

const AboutUs = () => {
  return (
    <section className="about" id="about">
      <div className="about__container">
        <header className="about__header">
          <span className="about__eyebrow">
            <Info size={14} aria-hidden="true" />
            About GreenBasket
          </span>
          <h1 className="about__title">Honest Food, From Soil &amp; Sea to Your Kitchen</h1>
          <p className="about__lead">
            Founded in 2018 as a neighborhood produce stall, GreenBasket was built to solve one
            everyday problem: getting genuinely fresh vegetables and clean, hygienically cut
            non-veg items without spending your morning hopping between markets.
          </p>
        </header>

        <ul className="about__stats">
          {stats.map((stat) => (
            <li key={stat.label} className="about__stat">
              <span className="about__stat-value">{stat.value}</span>
              <span className="about__stat-label">{stat.label}</span>
            </li>
          ))}
        </ul>

        <div className="about__section">
          <h2 className="about__subheading">What Guides Every Order</h2>
          <div className="about__grid">
            {values.map(({ Icon, title, text }) => (
              <article key={title} className="about__card">
                <span className="about__card-icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3 className="about__card-title">{title}</h3>
                <p className="about__card-text">{text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="about__section">
          <h2 className="about__subheading">How Your Basket Travels Each Morning</h2>
          <div className="about__timeline">
            {journeySteps.map((item) => (
              <article key={item.step} className="about__step">
                <span className="about__step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="about__contact-box">
          <div>
            <h2>Need Help With an Order or Bulk Kitchen Supply?</h2>
            <p>
              Central Cold-Hub: 42 Greenfields Road, Indiranagar · Open Daily 6:00 AM – 10:00 PM
              <br />
              Customer Care: care@greenbasket.in · Phone: +91 80 4123 8900
            </p>
          </div>
          <div className="about__contact-actions">
            <Link to="/veg" className="about__cta about__cta--green">
              <Leaf size={16} aria-hidden="true" />
              Browse Veg
            </Link>
            <Link to="/nonveg" className="about__cta about__cta--meat">
              <Drumstick size={16} aria-hidden="true" />
              Browse Non-Veg
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
