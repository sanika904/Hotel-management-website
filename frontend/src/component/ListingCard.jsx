import React from "react";
import "./ListingCard.css";

function ListingCard({ image, title, price }) {
  return (
    <div className="card">
      <img src={image} alt="listing" />
      <div className="card-info">
        <h4>{title}</h4>
        <p>₹{price} night</p>
      </div>
    </div>
  );
}

export default ListingCard;
