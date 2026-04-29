import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function SignUp() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name) newErrors.name = "Full name is required";

    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email format";

    if (!formData.password)
      newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Minimum 6 characters required";

    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Account Created Successfully 🎉");
      navigate("/login");
    }
  };

  return (
    <motion.div
      className="login-wrapper"
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >

      {/* LEFT SIDE */}
      <div className="login-left">
        <h1>Create Account 🚀</h1>
        <p>Join us and explore amazing experiences</p>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <div className="login-card">
          <h2 className="login-title">Sign Up</h2>

          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="input-group">
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
              />
              <label>Full Name</label>
            </div>
            {errors.name && (
              <p className="error-text">{errors.name}</p>
            )}

            {/* Email */}
            <div className="input-group">
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
              />
              <label>Email Address</label>
            </div>
            {errors.email && (
              <p className="error-text">{errors.email}</p>
            )}

            {/* Password */}
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
              />
              <label>Password</label>
            </div>
            {errors.password && (
              <p className="error-text">{errors.password}</p>
            )}

            {/* Confirm Password */}
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <label>Confirm Password</label>
            </div>
            {errors.confirmPassword && (
              <p className="error-text">
                {errors.confirmPassword}
              </p>
            )}

            {/* Show Password Toggle */}
            <div className="show-pass">
              <input
                type="checkbox"
                onChange={() => setShowPassword(!showPassword)}
              />
              <span>Show Password</span>
            </div>

            <button type="submit" className="login-btn">
              Create Account
            </button>

            <p className="signup-text">
              Already have an account?{" "}
              <span onClick={() => navigate("/login")}>
                Login
              </span>
            </p>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

export default SignUp;
