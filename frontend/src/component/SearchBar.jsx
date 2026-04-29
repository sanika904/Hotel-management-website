import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";
import "../css/SearchBar.css";

function SearchBar() {
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [guests, setGuests] = useState(1);

  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/services?location=${location}`);
  };

  return (
    <div className="search-bar">

      {/* WHERE */}
      <div className="search-item">
        <label>Where</label>
        <input
          type="text"
          placeholder="Search destinations"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      {/* CHECK IN */}
      <div className="search-item">
        <label>Check in</label>
        <DatePicker
          selected={startDate}
          onChange={(date) => setStartDate(date)}
          selectsStart
          startDate={startDate}
          endDate={endDate}
          minDate={new Date()}
          placeholderText="Add date"
        />
      </div>

      {/* CHECK OUT */}
      <div className="search-item">
        <label>Check out</label>
        <DatePicker
          selected={endDate}
          onChange={(date) => setEndDate(date)}
          selectsEnd
          startDate={startDate}
          endDate={endDate}
          minDate={startDate}
          placeholderText="Add date"
        />
      </div>

      {/* GUESTS */}
      <div className="search-item">
        <label>Guests</label>
        <input
          type="number"
          min="1"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />
      </div>

      <button className="search-btn" onClick={handleSearch}>
        🔍
      </button>
    </div>
  );
}

export default SearchBar;