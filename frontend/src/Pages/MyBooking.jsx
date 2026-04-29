import React, { useContext } from "react";
import { BookingContext } from "../context/BookingContext";
import { motion } from "framer-motion";
import "../css/MyBooking.css";

function MyBooking() {
  const { bookings, cancelBooking, undoCancel } =
    useContext(BookingContext);

  if (bookings.length === 0) {
    return (
      <div className="empty-booking">
        <h2>No Bookings Yet 😔</h2>
      </div>
    );
  }

  return (
    <div className="mybooking-page">
      <h2>My Bookings</h2>

      <div className="booking-list">
        {bookings.map((booking) => (
          <motion.div
            key={booking.id}
            className={`booking-card ${
              booking.status === "Cancelled" ? "cancelled-card" : ""
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="card-header">
              <h3>{booking.location}</h3>
              <span
                className={`status-badge ${
                  booking.status === "Confirmed"
                    ? "confirmed"
                    : "cancelled"
                }`}
              >
                {booking.status}
              </span>
            </div>

            <p><strong>Name:</strong> {booking.name}</p>
            <p><strong>Guests:</strong> {booking.guests}</p>
            <p><strong>Price:</strong> ₹{booking.price}</p>

            {booking.status === "Confirmed" ? (
              <button
                className="cancel-btn"
                onClick={() => cancelBooking(booking.id)}
              >
                Cancel Booking
              </button>
            ) : (
              <button
                className="undo-btn"
                onClick={() => undoCancel(booking.id)}
              >
                Undo Cancel
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default MyBooking;
