import React, { useState } from "react";

function Help() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been sent successfully! ✅");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={{ padding: "60px 80px", maxWidth: "900px", margin: "auto" }}>
      
      {/* HELP SECTION */}
      <h2 style={{ marginBottom: "20px" }}>Help Center 🆘</h2>

      <div style={{ marginBottom: "40px" }}>
        <h4>How to book a property?</h4>
        <p>Select property → Click Book → Fill details → Confirm booking.</p>

        <h4 style={{ marginTop: "15px" }}>How to add listing?</h4>
        <p>Login → Click Add Listing → Fill form → Submit.</p>

        <h4 style={{ marginTop: "15px" }}>Payment issues?</h4>
        <p>Please contact support team using the form below.</p>
      </div>

      <hr style={{ margin: "40px 0" }} />

      {/* CONTACT SECTION */}
      <h2 style={{ marginBottom: "20px" }}>Contact Support 📩</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        ></textarea>

        <button
          type="submit"
          style={{
            padding: "12px",
            backgroundColor: "#ff385c",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Send Message
        </button>

      </form>

    </div>
  );
}

export default Help;