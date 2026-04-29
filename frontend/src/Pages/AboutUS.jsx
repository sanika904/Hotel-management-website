// src/Pages/AboutUs.jsx
import React from "react";
import "../css/AboutUs.css";

const AboutUs = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <h1>Belong anywhere</h1>
          <p>
            We help people feel at home wherever they travel.
          </p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="about-section">
        <div className="about-container">
          <h2>Our Mission</h2>
          <p>
            Airbnb Clone connects travelers with unique homes and experiences 
            around the world. Our mission is to make travel accessible, safe, 
            and meaningful for everyone.
          </p>
        </div>
      </section>

      {/* Community Section */}
      <section className="about-section light-bg">
        <div className="about-container">
          <h2>Our Community</h2>
          <p>
            We build a trusted community of hosts and guests. 
            From cozy apartments to luxury villas, we make it easy 
            to discover stays that fit every journey.
          </p>
        </div>
      </section>

      {/* Trust Section */}
      <section className="about-section">
        <div className="about-container">
          <h2>Trust & Safety</h2>
          <p>
            Security, transparency, and reliability are at the heart 
            of our platform. We ensure smooth booking experiences 
            with real-time availability and verified listings.
          </p>
        </div>
      </section>
    </>
  );
};

export default AboutUs;