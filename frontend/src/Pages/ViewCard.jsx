import React from "react";
import { useNavigate } from "react-router-dom";

export default function ViewCard({ listing }) {
  const navigate = useNavigate();

  return (
    <div
      className="border rounded-lg shadow hover:shadow-lg cursor-pointer overflow-hidden transition transform hover:-translate-y-1"
      onClick={() => navigate(`/listing/${listing.id}`)}
    >
      <img
        src={listing.img}
        alt={listing.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg">{listing.title}</h3>
        <p className="text-gray-600 mt-1">${listing.price}</p>
        <p className="text-gray-500 mt-2 line-clamp-2">{listing.description}</p>
      </div>
    </div>
  );
}
