import React from "react";
import { useLocation } from "react-router-dom";
import "./Services.css";

import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";

function Services() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchLocation = queryParams.get("location");

  const hotels = [
    {
      name: "Sunset Residency",
      city: "pune",
      price: "₹2500 / night",
      image: img1,
      services: ["Free WiFi", "Swimming Pool", "Parking", "Restaurant"],
    },
    {
      name: "Royal Palace Hotel",
      city: "mumbai",
      price: "₹3500 / night",
      image: img2,
      services: ["Free WiFi", "Parking", "Restaurant"],
    },
    {
      name: "Green Valley Stay",
      city: "pune",
      price: "₹1800 / night",
      image: img3,
      services: ["Free WiFi", "Parking"],
    },
  ];

  const filteredHotels = searchLocation
    ? hotels.filter((hotel) =>
        hotel.city.toLowerCase().includes(searchLocation.toLowerCase())
      )
    : hotels;

  return (
    <div className="services-section">
      <h2>Available Hotels</h2>

      {searchLocation && (
        <div className="search-result">
          Showing results for: <span>{searchLocation}</span>
        </div>
      )}

      <div className="services-container">
        {filteredHotels.length > 0 ? (
          filteredHotels.map((hotel, index) => (
            <div key={index} className="service-card">
              
              {/* ✅ IMAGE */}
              <img src={hotel.image} alt={hotel.name} />

              <h3>{hotel.name}</h3>
              <p className="hotel-city">City: {hotel.city}</p>
              <p className="hotel-price">{hotel.price}</p>

              <div className="hotel-services">
                <h4>Services:</h4>
                <ul>
                  {hotel.services.map((service, i) => (
                    <li key={i}>• {service}</li>
                  ))}
                </ul>
              </div>

            </div>
          ))
        ) : (
          <p className="no-results">No hotels found.</p>
        )}
      </div>
    </div>
  );
}

export default Services;