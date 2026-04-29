// src/component/Navbar.jsx
import React, { useState, useEffect, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaAirbnb, FaUserCircle, FaSearch, FaBars } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import "../css/Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [location, setLocation] = useState("");

  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate("/");
  };

  // 🔍 Search Function
  const handleSearch = () => {
    if (location.trim() !== "") {
      navigate(`/services?location=${location}`);
      setLocation("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <nav className={`airbnb-navbar ${scrolled ? "shadow-nav" : ""}`}>
      <div className="nav-container">

        {/* LEFT LOGO */}
        <NavLink to="/" className="logo">
          <FaAirbnb className="logo-icon" />
          <span>airbnb</span>
        </NavLink>

        {/* CENTER MENU */}
        <div className="nav-center">
          <NavLink to="/" end className="nav-link">Home</NavLink>
          <NavLink to="/services" className="nav-link">Services</NavLink>
          <NavLink to="/experiences" className="nav-link">Experiences</NavLink>
          <NavLink to="/about" className="nav-link">About Us</NavLink>
        </div>

        {/* SEARCH BAR */}
        <div className="nav-search">
          <input
            type="text"
            placeholder="Search location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={handleKeyPress}
            className="search-input"
          />

          <button className="search-btn" onClick={handleSearch}>
            <FaSearch />
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="nav-right">
          {!user ? (
            <>
              <NavLink to="/login" className="nav-link">Login</NavLink>
              <NavLink to="/signup" className="signup-btn">Sign Up</NavLink>
            </>
          ) : (
            <div className="profile-wrapper">
              <div
                className="profile-box"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <FaBars />
                <FaUserCircle size={26} />
              </div>

              {showDropdown && (
                <div className="dropdown-menu-custom">
                  <NavLink to="/profile" onClick={() => setShowDropdown(false)}>Profile</NavLink>
                  <hr />

                  <NavLink to="/add" onClick={() => setShowDropdown(false)}>Add Listing</NavLink>
                  <NavLink to="/mylisting" onClick={() => setShowDropdown(false)}>My Listing</NavLink>
                  <NavLink to="/mybooking" onClick={() => setShowDropdown(false)}>My Booking</NavLink>
                  <hr />

                  <NavLink to="/help" onClick={() => setShowDropdown(false)}>Help</NavLink>
                  <hr />

                  <div className="logout" onClick={handleLogout}>Logout</div>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;