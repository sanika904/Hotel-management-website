import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";

function Rating({ listingId }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [comment, setComment] = useState("");

  // Load reviews from localStorage
  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("reviews")) || {};

    if (stored[listingId]) {
      setReviews(stored[listingId]);
    }
  }, [listingId]);

  const handleSubmit = () => {
    if (rating === 0 || comment.trim() === "") {
      alert("Please give rating and comment");
      return;
    }

    const newReview = {
      rating,
      comment,
      date: new Date().toLocaleDateString(),
    };

    const stored =
      JSON.parse(localStorage.getItem("reviews")) || {};

    if (!stored[listingId]) {
      stored[listingId] = [];
    }

    stored[listingId].push(newReview);

    localStorage.setItem("reviews", JSON.stringify(stored));

    setReviews(stored[listingId]);
    setRating(0);
    setComment("");
  };

  const average =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) /
          reviews.length
        ).toFixed(1)
      : 0;

  return (
    <div className="mt-3">

      {/* ⭐ Average Rating */}
      {reviews.length > 0 && (
        <h5>
          ⭐ {average} ({reviews.length} reviews)
        </h5>
      )}

      {/* ⭐ Star Select */}
      <div style={{ display: "flex", gap: "5px" }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            size={24}
            style={{ cursor: "pointer" }}
            color={
              star <= (hover || rating)
                ? "#FF385C"
                : "#ddd"
            }
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(null)}
          />
        ))}
      </div>

      {/* ✍ Comment Box */}
      <textarea
        className="form-control mt-2"
        placeholder="Write your review..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      ></textarea>

      <button
        className="btn btn-danger mt-2"
        onClick={handleSubmit}
      >
        Submit Review
      </button>

      {/* 📝 Review List */}
      <div className="mt-4">
        {reviews.map((rev, index) => (
          <div
            key={index}
            className="border rounded p-3 mb-2"
          >
            <strong>⭐ {rev.rating}</strong>
            <p className="mb-1">{rev.comment}</p>
            <small className="text-muted">
              {rev.date}
            </small>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Rating;
