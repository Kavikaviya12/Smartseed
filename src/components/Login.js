import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import bgImage from "../assets/pro.jpg";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div 
      className="login-container" 
      style={{ 
        background: `url(${bgImage}) no-repeat center center`,
        backgroundSize: "cover",
        height: "100vh",
        width: "100vw"
      }}
    >
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} autoComplete="off"> 
          <input
            type="email"
            required
            placeholder="Email"
            className="login-input"
            autoComplete="off"   // 🔒 autocomplete disabled
          />
          <input
            type="password"
            required
            placeholder="Password"
            className="login-input"
            autoComplete="off"   // 🔒 autocomplete disabled
          />
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
        <p className="login-text">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
