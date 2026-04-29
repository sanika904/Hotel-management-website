import { createContext, useState } from "react";

import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";
import img4 from "../assets/images/img4.jpg";
import img5 from "../assets/images/img5.jpg";
import img6 from "../assets/images/img6.jpg";

export const ListingContext = createContext();

function Listingcontext1({ children }) {
  const [listings, setListings] = useState([
    {
      id: 1,
      title: "Luxury Villa",
      img: img1,
      location: "Mumbai",
      price: 5000,
      rating: 4.8,
      category: "Villas",   // ✅ Added
      userId: 1,
    },
    {
      id: 2,
      title: "Modern Apartment",
      img: img2,
      location: "Pune",
      price: 3000,
      rating: 4.5,
      category: "City",   // ✅ Added
      userId: 1,
    },
    {
      id: 3,
      title: "Cozy Cottage",
      img: img3,
      location: "Mahabaleshwar",
      price: 2000,
      rating: 4.2,
      category: "Mountain",   // ✅ Added
      userId: 1,
    },
    {
      id: 4,
      title: "Beach House",
      img: img4,
      location: "Goa",
      price: 4000,
      rating: 4.7,
      category: "Beach",   // ✅ Added
      userId: 1,
    },
    {
      id: 5,
      title: "Mount Lavinia Hotel",
      img: img5,
      location: "Colombo",
      price: 7000,
      rating: 4.9,
      category: "Beach",   // ✅ Added
      userId: 1,
    },
    {
      id: 6,
      title: "Passalacqua",
      img: img6,
      location: "Lake Como",
      price: 10000,
      rating: 5.0,
      category: "Mountain",   // ✅ Added
      userId: 1,
    },
  ]);

  // ✅ Add Listing
  const addListing = (newListing) => {
    setListings((prev) => [...prev, newListing]);
  };

  // ✅ Delete Listing
  const deleteListing = (id) => {
    setListings((prev) =>
      prev.filter((listing) => listing.id !== id)
    );
  };

  return (
    <ListingContext.Provider
      value={{ listings, addListing, deleteListing }}
    >
      {children}
    </ListingContext.Provider>
  );
}

export default Listingcontext1;