import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ListingContext from "../context/ListingContext"; // named export

function ListingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {listings} = useContext(ListingContext);

  if (!listings || listings.length === 0) return <p>Loading listings...</p>;

  const listing = listings.find((item) => item.id === parseInt(id));
  if (!listing) return <p>Listing not found!</p>;

  const { title, image, price, location } = listing;

  return (
    <div className="container mt-5">
      <button onClick={() => navigate(-1)} className="btn btn-secondary mb-3">
        ← Back
      </button>
      <h2>{title}</h2>
      <img src={image} alt={title} style={{ maxWidth: "100%", borderRadius: "8px" }} />
      <p className="mt-3">Price: ₹{price}</p>
      <p>Location: {location}</p>
    </div>
  );
}

export default ListingDetail;
