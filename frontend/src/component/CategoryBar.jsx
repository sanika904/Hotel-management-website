import React from "react";
import "./CategoryBar.css";

function CategoryBar() {
  const categories = [
    "Amazing views",
    "Beach",
    "Cabins",
    "Trending",
    "Farms",
    "Lake",
    "Rooms",
  ];

  return (
    <div className="category-bar">
      {categories.map((item, index) => (
        <div key={index} className="category-item">
          {item}
        </div>
      ))}
    </div>
  );
}

export default CategoryBar;
