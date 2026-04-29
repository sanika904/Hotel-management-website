import React, { createContext, useState } from "react";

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);

  const addBooking = (booking) => {
    setBookings([
      ...bookings,
      {
        ...booking,
        id: Date.now(),
        status: "Confirmed",
      },
    ]);
  };

  const cancelBooking = (id) => {
    setBookings(
      bookings.map((booking) =>
        booking.id === id
          ? { ...booking, status: "Cancelled" }
          : booking
      )
    );
  };

  const undoCancel = (id) => {
    setBookings(
      bookings.map((booking) =>
        booking.id === id
          ? { ...booking, status: "Confirmed" }
          : booking
      )
    );
  };

  return (
    <BookingContext.Provider
      value={{ bookings, addBooking, cancelBooking, undoCancel }}
    >
      {children}
    </BookingContext.Provider>
  );
};
