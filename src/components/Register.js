import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";
import bgImage from "../assets/pro.jpg";


export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    navigate("/login"); // redirect to login page
  };

  return (
    <div className="register-container">
    <div 
    className="register-container" 
    style={{ 
    background: `url(${bgImage}) no-repeat center center/cover`,
    height: "100vh"
    }}
    ></div>
      {/* ✅ Transparent Glass Box */}
      <div className="register-box">
        <h2>Register</h2>
        <form onSubmit={handleRegister} autoComplete="off">
          <input
            type="text"
            placeholder="Name"
            className="register-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="off"
          />
          <input
            type="email"
            placeholder="Email"
            className="register-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="off"
          />
          <input
            type="password"
            placeholder="Password"
            className="register-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            className="register-input"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
          />
          <button type="submit" className="register-button">
            Register
          </button>
        </form>

        {error && <p className="register-text">{error}</p>}

        <p className="register-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
