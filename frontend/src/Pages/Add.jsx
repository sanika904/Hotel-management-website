// src/Pages/AddListing.jsx
import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ListingContext } from "../context/Listingcontext1";
import { AuthContext } from "../context/AuthContext";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../css/AddListing.css";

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

// Recenter Map
function RecenterMap({ coordinates }) {
  const map = useMap();
  useEffect(() => {
    map.setView(coordinates, 13);
  }, [coordinates, map]);
  return null;
}

function AddListing() {
  const navigate = useNavigate();
  const { addListing } = useContext(ListingContext);
  const { user } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [locationName, setLocationName] = useState("");
  const [imgFile, setImgFile] = useState(null);
  const [imgPreview, setImgPreview] = useState("");
  const [description, setDescription] = useState("");

  const [coordinates, setCoordinates] = useState({ lat: 19.076, lng: 72.8777 });
  const [markers, setMarkers] = useState([]);

  // 🔥 Fetch coordinates when location changes
  const fetchCoordinates = async (location) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`
      );
      const data = await response.json();
      if (data.length > 0) {
        const { lat, lon } = data[0];
        const coords = { lat: parseFloat(lat), lng: parseFloat(lon) };
        setCoordinates(coords);
        setMarkers([{ position: coords, title: location }]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImgFile(file);
      setImgPreview(URL.createObjectURL(file));
    }
  };

  const handleLocationBlur = () => {
    if (locationName) {
      fetchCoordinates(locationName);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first!");
      return;
    }

    const listingData = {
      id: Date.now(),
      title,
      location: locationName,
      price,
      img: imgPreview,
      description,
      userId: user.id,
      coordinates,
    };

    addListing(listingData);
    alert("Listing Added Successfully 🎉");
    navigate("/mylisting");
  };

  return (
    <div className="addlisting-page">
      <div className="addlisting-container">

        {/* Form */}
        <div className="addlisting-form-card">
          <h2 className="text-center mb-4 fw-bold">Add Your Listing 🏡</h2>

          <form onSubmit={handleSubmit} className="booking-form">

            <input
              type="text"
              placeholder="Property Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Location (e.g. Pune, India)"
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              onBlur={handleLocationBlur}
              required
            />

            <input
              type="number"
              placeholder="Price (₹ / night)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
            />

            <textarea
              placeholder="Description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>

            <button type="submit" className="btn-confirm-booking">
              Add Listing
            </button>

          </form>
        </div>

        {/* Preview + Map */}
        <div className="addlisting-preview-card" style={{ marginTop: "20px" }}>

          {imgPreview && (
            <img
              src={imgPreview}
              alt="preview"
              style={{ width: "100%", marginBottom: "10px", borderRadius: "10px" }}
            />
          )}

          <MapContainer
            center={coordinates}
            zoom={13}
            style={{ height: "300px", width: "100%", borderRadius: "10px" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            {markers.map((m, idx) => (
              <Marker key={idx} position={m.position}>
                <Popup>{m.title}</Popup>
              </Marker>
            ))}
            <RecenterMap coordinates={coordinates} />
          </MapContainer>

        </div>

      </div>
    </div>
  );
}

export default AddListing;