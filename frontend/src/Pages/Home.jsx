import React, { useContext, useState } from "react";
import { ListingContext } from "../context/Listingcontext1";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUmbrellaBeach,
  FaMountain,
  FaHome,
  FaCity,
} from "react-icons/fa";

import SearchBar from "../component/SearchBar";
import "../css/Home.css";

function Home() {
  const { listings } = useContext(ListingContext);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    { name: "All", icon: <FaHome /> },
    { name: "Beach", icon: <FaUmbrellaBeach /> },
    { name: "Mountain", icon: <FaMountain /> },
    { name: "Villas", icon: <FaHome /> },
    { name: "City", icon: <FaCity /> },
  ];

  // CATEGORY FILTER
  const filteredListings =
    activeCategory === "All"
      ? listings
      : listings.filter(
          (item) =>
            item.category?.toLowerCase() ===
            activeCategory.toLowerCase()
        );

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Find your next stay</h1>
          <p>Search low prices on hotels, homes and much more...</p>

          {/* ✅ SEARCH BAR COMPONENT */}
          <SearchBar />

        </div>
      </div>

      {/* CATEGORY SECTION */}
      <div className="category-section">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className={`category-item ${
              activeCategory === cat.name ? "active" : ""
            }`}
            onClick={() => setActiveCategory(cat.name)}
          >
            <div className="cat-icon">{cat.icon}</div>
            <span>{cat.name}</span>
          </div>
        ))}
      </div>

      {/* LISTINGS */}
      <div className="home-container">
        <h2 className="section-title">
          {activeCategory === "All"
            ? "Explore Stays"
            : `${activeCategory} Stays`}
        </h2>

        <div className="listing-grid">
          {filteredListings.length > 0 ? (
            filteredListings.map((listing) => (
              <motion.div
                key={listing.id}
                className="listing-card"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                <Link to={`/listing/${listing.id}`} className="card-link">
                  
                  <div className="img-wrapper">
                    <img
                      src={listing.img}
                      alt={listing.title}
                    />
                  </div>

                  <div className="card-content">
                    <div className="card-top">
                      <h4>{listing.title}</h4>
                      <span>⭐ {listing.rating || 4.5}</span>
                    </div>

                    <p className="location">
                      📍 {listing.location}
                    </p>

                    <p className="price">
                      <strong>₹ {listing.price}</strong> / night
                    </p>
                  </div>

                </Link>
              </motion.div>
            ))
          ) : (
            <p style={{ textAlign: "center" }}>
              No listings available for this category.
            </p>
          )}
        </div>
      </div>

    </div>
  );
}

export default Home;