
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaChartLine, FaTasks, FaCheckCircle } from "react-icons/fa";
import "./Reports.css";

export default function Reports() {
  const reports = [
    {
      id: 1,
      title: "Project Progress",
      description: "Current project progress status and milestones achieved.",
      icon: <FaChartLine size={28} />,
    },
    {
      id: 2,
      title: "Tasks Completed",
      description: "Total tasks completed by team members this month.",
      icon: <FaTasks size={28} />,
    },
    {
      id: 3,
      title: "Performance Report",
      description: "Performance analysis of ongoing projects and tasks.",
      icon: <FaCheckCircle size={28} />,
    },
  ];

  return (
    <div className="reports-page">
      {/* Back Button */}
      <Link to="/dashboard" className="reports-back-btn">
        <FaArrowLeft /> Back
      </Link>

      <h1>Reports Dashboard</h1>

      <div className="reports-list">
        {reports.map((report) => (
          <div key={report.id} className="report-card">
            <div className="report-icon">{report.icon}</div>
            <h2>{report.title}</h2>
            <p>{report.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}