// pages/Login.jsx
import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // Clear old messages

    try {
      const response = await axios.post(
  `${import.meta.env.VITE_API_BASE_URL}/api/auth/login`,
  {
    email: formData.email.trim(),
    password: formData.password.trim(),
  }
);


      console.log("Login Success:", response.data);
      setMessage(response.data.message || "✅ Login successful!");

      // Example: save token / userId
      // localStorage.setItem("token", response.data.token);
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);

      if (error.response) {
        if (error.response.status === 401) {
          setMessage("❌ Invalid email or password. Please try again.");
        } else {
          setMessage(error.response.data?.error || "❌ Login failed!");
        }
      } else if (error.request) {
        setMessage("⚠️ Server did not respond. Try again later.");
      } else {
        setMessage("⚠️ An unexpected error occurred.");
      }
    }
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="login-title">Login</h2>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-input"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            name="password"
            className="form-input"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="form-actions" style={{ justifyContent: "center" }}>
          <button type="submit">Login</button>
        </div>

        {message && (
          <p
  style={{
    textAlign: "center",
    marginTop: "15px",
    color: message.startsWith("✅") ? "red" : "green",
  }}
>
  {message}
</p>

        )}
      </form>
    </div>
  );
};

export default Login;
