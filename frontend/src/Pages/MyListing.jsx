// src/Pages/MyListing.jsx
import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ListingContext } from "../context/Listingcontext1";
import { AuthContext } from "../context/AuthContext";

function MyListing() {
  const { listings, deleteListing } = useContext(ListingContext);
  const { user } = useContext(AuthContext);
  const [likedIds, setLikedIds] = useState([]);

  const userId = user?.id;

  const myListings = listings.filter(
    (listing) => listing.userId === userId
  );

  useEffect(() => {
    const savedLikes =
      JSON.parse(localStorage.getItem("likedListings")) || [];
    setLikedIds(savedLikes);
  }, []);

  const toggleLike = (id) => {
    let updatedLikes;

    if (likedIds.includes(id)) {
      updatedLikes = likedIds.filter((likeId) => likeId !== id);
    } else {
      updatedLikes = [...likedIds, id];
    }

    setLikedIds(updatedLikes);
    localStorage.setItem(
      "likedListings",
      JSON.stringify(updatedLikes)
    );
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating || 0);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <>
        {"★".repeat(fullStars)}
        {halfStar && "⯪"}
        {"☆".repeat(emptyStars)}
      </>
    );
  };

  if (myListings.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3>You have no listings yet 😢</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4">My Listings</h2>

      <div className="row">
        {myListings.map((listing) => (
          <div key={listing.id} className="col-md-4 mb-4">
            <div className="card shadow-lg border-0 h-100">

              {/* Image */}
              <img
                src={listing.img}
                alt={listing.title}
                className="card-img-top"
                style={{
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">
                <h5 className="fw-bold">{listing.title}</h5>

                <p>📍 {listing.location}</p>

                <p className="fw-semibold">
                  ₹{listing.price} / night
                </p>

                <p>
                  <span style={{ color: "#FFD700" }}>
                    {renderStars(listing.rating)}
                  </span>{" "}
                  ({listing.rating || 0})
                </p>

                {/* 🔥 GOOGLE MAP */}
                <div style={{ marginTop: "10px" }}>
                  <iframe
                    title="map"
                    width="100%"
                    height="200"
                    style={{
                      borderRadius: "10px",
                      border: "0",
                    }}
                    loading="lazy"
                    allowFullScreen
                    src={`https://www.google.com/maps?q=${listing.location}&output=embed`}
                  ></iframe>
                </div>

                {/* Buttons */}
                <div className="d-flex flex-wrap gap-2 mt-3">
                  <Link
                    to={`/listing/${listing.id}`}
                    className="btn btn-primary btn-sm"
                  >
                    View
                  </Link>

                  <button
                    className={`btn btn-sm ${
                      likedIds.includes(listing.id)
                        ? "btn-danger"
                        : "btn-outline-danger"
                    }`}
                    onClick={() => toggleLike(listing.id)}
                  >
                    {likedIds.includes(listing.id)
                      ? "❤️ Liked"
                      : "♡ Like"}
                  </button>

                  <button
                    className="btn btn-dark btn-sm"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete this listing?"
                        )
                      ) {
                        deleteListing(listing.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyListing;
