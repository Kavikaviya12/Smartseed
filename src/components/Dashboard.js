
import React from "react";
import { Link } from "react-router-dom";
import { FaTasks, FaProjectDiagram, FaChartLine, FaArrowLeft } from "react-icons/fa";
import "./Dashboard.css";

export default function Dashboard() {
  const cards = [
    { name: "My Tasks", icon: <FaTasks />, path: "/tasks" },
    { name: "Projects", icon: <FaProjectDiagram />, path: "/myprojects" },
    { name: "Reports", icon: <FaChartLine />, path: "/reports" },
  ];

  return (
    <div className="dashboard-page">
      {/* Back button */}
      <Link to="/home" className="dashboard-back-btn">
        <FaArrowLeft /> Back
      </Link>

      <h1>Dashboard</h1>
      <div className="dashboard-cards">
        {cards.map((card, idx) => (
          <Link key={idx} to={card.path} className="dashboard-card">
            <div className="card-icon">{card.icon}</div>
            <div className="card-name">{card.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
