import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

// Components & Pages
import Navbar from "./component/Navbar";
import Footer from "./component/footer";
import Services from "./component/Services";
import Experiences from "./component/Experiences";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import Profile from "./Pages/Profile";
import ListingDetail from "./Pages/ListingDetail";
import Booked from "./Pages/Booked";
import MyListing from "./Pages/MyListing";
import MyBooking from "./Pages/MyBooking";
import Add from "./Pages/Add";
import AboutUS from "./Pages/AboutUS";
import Help from "./Pages/Help";
import "leaflet/dist/leaflet.css";

// Context Providers
import { AuthProvider } from "./context/AuthContext";
import ListingProvider from "./context/Listingcontext1";
import { BookingProvider } from "./context/BookingContext";


function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/listing/:id" element={<ListingDetail />} />
        <Route path="/book" element={<Booked />} />
        <Route path="/add" element={<Add />} />
        <Route path="/mylisting" element={<MyListing />} />
        <Route path="/mybooking" element={<MyBooking />} />
        <Route path="/services" element={<Services />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/about" element={<AboutUS/>} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <AuthProvider>
      <BookingProvider>
        <ListingProvider>
          <div className="d-flex flex-column min-vh-100">
            <Navbar />

            {/* Main Content */}
            <div
              className="flex-grow-1"
              style={{
                marginTop: "90px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <AnimatedRoutes />
            </div>

            <Footer />
          </div>
        </ListingProvider>
      </BookingProvider>
    </AuthProvider>
  );
}

export default App;
