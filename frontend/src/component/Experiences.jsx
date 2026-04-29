import React, { useState } from "react";
import "../css/Experiences.css";
import { FaHiking, FaUtensils, FaPaintBrush, FaWater } from "react-icons/fa";

function Experiences() {
  const [activeIndex, setActiveIndex] = useState(null);

  const experiences = [
    {
      icon: <FaHiking />,
      title: "Mountain Adventure",
      description: "Explore breathtaking mountain trails with expert guides.",
      details:
        "Enjoy full-day trekking, campfire nights, and scenic photography spots.",
    },
    {
      icon: <FaUtensils />,
      title: "Cooking Classes",
      description: "Learn authentic local recipes from top chefs.",
      details:
        "Hands-on cooking session + recipe book + tasting experience.",
    },
    {
      icon: <FaPaintBrush />,
      title: "Art & Culture",
      description: "Discover local art, museums and cultural stories.",
      details:
        "Visit galleries, interact with artists and explore hidden gems.",
    },
    {
      icon: <FaWater />,
      title: "Water Activities",
      description: "Enjoy kayaking, surfing and beachside fun.",
      details:
        "Professional trainers + safety equipment included.",
    },
  ];

  const handleExplore = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="experiences-section">
      <h2>Explore Experiences</h2>

      <div className="experiences-container">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-card">
            <div className="experience-icon">{exp.icon}</div>
            <h3>{exp.title}</h3>
            <p>{exp.description}</p>

            <button
              className="explore-btn"
              onClick={() => handleExplore(index)}
            >
              {activeIndex === index ? "Close" : "Explore"}
            </button>

            {activeIndex === index && (
              <div className="experience-details">
                {exp.details}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experiences;