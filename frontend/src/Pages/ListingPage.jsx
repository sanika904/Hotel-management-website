// src/pages/ListingPage.jsx
import React, { useContext, useState } from "react";
import { listingDataContext } from "../context/Listingcontext1";
import { useNavigate } from "react-router-dom";

function ListingPage() {
  const { listings } = useContext(listingDataContext);
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const listingsPerPage = 3;

  const indexOfLast = currentPage * listingsPerPage;
  const indexOfFirst = indexOfLast - listingsPerPage;
  const currentListings = listings.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(listings.length / listingsPerPage);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Listings</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {currentListings.map((item) => (
          <div
            key={item.id}
            onClick={() => navigate(`/listing/${item.id}`)}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "200px",
              cursor: "pointer",
            }}
          >
            <img
              src={item.img}
              alt={item.title}
              style={{ width: "100%", height: "120px", objectFit: "cover" }}
            />
            <h3>{item.title}</h3>
            <p>Price: ${item.price}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        {[...Array(totalPages)].map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentPage(idx + 1)}
            style={{
              margin: "0 5px",
              padding: "5px 10px",
              backgroundColor: currentPage === idx + 1 ? "#4CAF50" : "#f0f0f0",
              color: currentPage === idx + 1 ? "#fff" : "#000",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ListingPage;
