import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ListingContext } from "../context/Listingcontext1";
import Rating from "../component/Rating";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../css/ListingDetail.css";

// Leaflet marker fix
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function ListingDetail() {
  const { id } = useParams();
  const { listings } = useContext(ListingContext);

  const listing = listings.find(
    (item) => item.id === parseInt(id)
  );

  if (!listing) {
    return (
      <div className="container mt-5">
        <h3>Listing not found</h3>
        <Link to="/" className="btn btn-primary mt-3">
          Back to Home
        </Link>
      </div>
    );
  }

  const coordinates = {
    lat: listing.lat || 15.4909,
    lng: listing.lng || 73.8278,
  };

  return (
    <motion.div
      className="listing-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="listing-container">

        {/* LEFT SIDE - MAP */}
        <div className="listing-left">
          <MapContainer
            center={coordinates}
            zoom={13}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <Marker position={coordinates}>
              <Popup>{listing.title}</Popup>
            </Marker>
          </MapContainer>
        </div>

        {/* RIGHT SIDE - DETAILS */}
        <div className="listing-right">
          <div className="details-card">

            <img
              src={listing.img}
              alt={listing.title}
              className="listing-image"
            />

            <h2>{listing.title}</h2>
            <p className="location">📍 {listing.location}</p>
            <h4 className="price">₹ {listing.price} / night</h4>

            {/* ⭐ Rating Section */}
            <div className="rating-section">
              <h5>Rate this property</h5>
              <Rating listingId={listing.id} />
            </div>

            {/* Book Button */}
            <Link
              to="/book"
              state={{ listing }}
              className="reserve-btn"
            >
              Book Now
            </Link>

          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default ListingDetail;
