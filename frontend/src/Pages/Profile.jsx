import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

function Profile() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div style={styles.centerBox}>
        <h3>Please login first</h3>
        <Link to="/login" style={styles.loginBtn}>
          Go to Login
        </Link>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>👤 Profile</h2>

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email || "xyz@gmail.com"}</p>

        <div style={styles.btnGroup}>
          <Link to="/mylisting" style={styles.listBtn}>
            My Listings
          </Link>

          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;

// 🎨 Styles
const styles = {
  page: {
    height: "80vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f7f7f7",
  },

  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    width: "350px",
    textAlign: "center",
  },

  title: {
    marginBottom: "20px",
  },

  btnGroup: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
  },

  listBtn: {
    padding: "10px 15px",
    borderRadius: "8px",
    textDecoration: "none",
    border: "1px solid #007bff",
    color: "#007bff",
  },

  logoutBtn: {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    background: "#ff385c",
    color: "#fff",
    cursor: "pointer",
  },

  centerBox: {
    height: "80vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

  loginBtn: {
    marginTop: "10px",
    padding: "10px 15px",
    background: "#007bff",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "8px",
  },
};