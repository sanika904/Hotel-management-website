import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    login({ name: username });

    localStorage.setItem(
      "user",
      JSON.stringify({ name: username })
    );

    navigate("/");
  };

  return (
    <motion.div
      className="login-wrapper"
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >

      {/* LEFT SIDE */}
      <div className="login-left">
        <h1>Welcome Back 👋</h1>
        <p>Login to continue your journey with us</p>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <div className="login-card">
          <h2 className="login-title">Login</h2>

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="input-group">
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <label>Username</label>
            </div>

            {/* Password */}
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label>Password</label>
            </div>

            {/* Show Password */}
            <div className="show-pass">
              <input
                type="checkbox"
                onChange={() => setShowPassword(!showPassword)}
              />
              <span>Show Password</span>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>

            <p className="signup-text">
              Don’t have an account?{" "}
              <span onClick={() => navigate("/signup")}>
                Sign Up
              </span>
            </p>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

export default Login;
