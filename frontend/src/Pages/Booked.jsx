import React, { useState, useContext, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { BookingContext } from "../context/BookingContext";
import { AuthContext } from "../context/AuthContext"; // ✅ ADDED
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { QRCodeCanvas } from "qrcode.react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../css/Booked.css";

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

// Map recenter component
function RecenterMap({ coordinates }) {
  const map = useMap();

  useEffect(() => {
    map.setView(coordinates, 15);
  }, [coordinates, map]);

  return null;
}

function Booked() {
  const navigate = useNavigate();
  const { addBooking } = useContext(BookingContext);
  const { user } = useContext(AuthContext); // ✅ ADDED

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [paid, setPaid] = useState(false);
  const [method, setMethod] = useState("qr");

  const pricePerNight = 2500;
  const totalPrice = pricePerNight;

  const [formData, setFormData] = useState({
    guests: "2",
    name: "",
    phone: "",
    location: "Goa, India",
  });

  const [coordinates, setCoordinates] = useState({
    lat: 15.4909,
    lng: 73.8278,
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // 🔒 LOGIN PROTECTION (VERY IMPORTANT)
  useEffect(() => {
    if (!user) {
      alert("Please login first!");
      navigate("/login");
    }
  }, [user, navigate]);

  // 🌍 Location fetch
  useEffect(() => {
    const fetchCoordinates = async () => {
      if (!formData.location) return;

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            formData.location
          )}&limit=1`
        );

        const data = await res.json();

        if (data && data.length > 0) {
          setCoordinates({
            lat: parseFloat(data[0].lat),
            lng: parseFloat(data[0].lon),
          });
        } else {
          alert("Location not found ❌");
        }
      } catch (err) {
        console.error("Location fetch error:", err);
      }
    };

    fetchCoordinates();
  }, [formData.location]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔒 EXTRA CHECK
    if (!user) {
      alert("Login required!");
      navigate("/login");
      return;
    }

    setShowPayment(true);
  };

  const handlePayment = () => {
    setTimeout(() => {
      const bookingData = {
        ...formData,
        checkIn: startDate,
        checkOut: endDate,
        price: totalPrice,
        coordinates,
      };

      addBooking(bookingData);
      setPaid(true);

      setTimeout(() => {
        navigate("/mybooking");
      }, 1500);
    }, 1500);
  };

  const upiId = "sanika@upi";
  const upiLink = `upi://pay?pa=${upiId}&pn=${formData.name}&am=${totalPrice}&cu=INR`;

  return (
    <motion.div
      className="booked-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="booked-container">

        {/* MAP */}
        <div className="booking-left">
          <MapContainer
            center={coordinates}
            zoom={15}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={coordinates}>
              <Popup>{formData.location}</Popup>
            </Marker>
            <RecenterMap coordinates={coordinates} />
          </MapContainer>
        </div>

        {/* FORM */}
        <div className="booking-right">
          <div className="form-card">

            {!showPayment ? (
              <>
                <h2>₹{pricePerNight}</h2>

                <form onSubmit={handleSubmit} className="booking-form">

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    placeholder="Location"
                  />

                  <div className="date-row">
                    <DatePicker
                      selected={startDate}
                      onChange={(date) => setStartDate(date)}
                      minDate={new Date()}
                      placeholderText="Check-in"
                      className="date-input"
                    />

                    <DatePicker
                      selected={endDate}
                      onChange={(date) => setEndDate(date)}
                      minDate={startDate}
                      placeholderText="Check-out"
                      className="date-input"
                    />
                  </div>

                  <input
                    type="number"
                    name="guests"
                    min="1"
                    value={formData.guests}
                    onChange={handleChange}
                    placeholder="Guests"
                  />

                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                  />

                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                  />

                  <p>Total: <strong>₹{totalPrice}</strong></p>

                  <button type="submit" className="booking-btn">
                    Reserve
                  </button>
                </form>
              </>
            ) : !paid ? (
              <>
                <h2>Complete Payment</h2>

                <div className="method-buttons">
                  <button onClick={() => setMethod("qr")}>QR</button>
                  <button onClick={() => setMethod("upi")}>UPI</button>
                  <button onClick={() => setMethod("card")}>Card</button>
                </div>

                <div className="payment-box">
                  {method === "qr" && (
                    <>
                      <QRCodeCanvas value={upiLink} size={180} />
                      <p style={{ fontSize: "12px", color: "gray" }}>
                        *Demo QR – No real payment required*
                      </p>
                    </>
                  )}

                  {method === "upi" && (
                    <p>Send ₹{totalPrice} to: {upiId}</p>
                  )}

                  {method === "card" && (
                    <>
                      <input placeholder="Card Number" />
                      <input placeholder="Expiry Date" />
                      <input placeholder="CVV" />
                    </>
                  )}

                  <button className="pay-btn" onClick={handlePayment}>
                    Pay ₹{totalPrice}
                  </button>
                </div>
              </>
            ) : (
              <div className="success-box">
                <h2>✅ Payment Successful!</h2>
                <p>Your stay is confirmed 🎉</p>
              </div>
            )}

          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default Booked;