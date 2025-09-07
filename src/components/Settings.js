import React from "react";
import { Link,} from "react-router-dom";
import { FaArrowLeft, FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext"; 
import "./Settings.css";

export default function Settings() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <div className="settings-page">
      {/* Back Button */}
      <Link to="/home" className="settings-back-btn">
        <FaArrowLeft style={{ marginRight: "6px" }} /> Back
      </Link>

      <h1>Settings</h1>

      {/* Profile Section */}
      <div className="settings-section">
        <h2>Profile</h2>
        <label>
          Name:
          <input type="text" placeholder="Enter your name" />
        </label>
        <label>
          Email:
          <input type="email" placeholder="Enter your email" />
        </label>
        <button className="save-btn">Save Profile</button>
      </div>

      {/* Change Password Section */}
      <div className="settings-section">
        <h2>Change Password</h2>
        <label>
          Current Password:
          <input type="password" placeholder="Enter current password" />
        </label>
        <label>
          New Password:
          <input type="password" placeholder="Enter new password" />
        </label>
        <button className="save-btn">Update Password</button>
      </div>

      {/* Theme Toggle + Logout */}
      <div className="settings-section">
        <h2>Theme</h2>
        <label className="theme-toggle">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          {darkMode ? (
            <>
              <FaMoon style={{ marginRight: "6px" }} /> Dark Mode
            </>
          ) : (
            <>
              <FaSun style={{ marginRight: "6px" }} /> Light Mode
            </>
          )}
        </label>
      </div>
    </div>
  );
}
