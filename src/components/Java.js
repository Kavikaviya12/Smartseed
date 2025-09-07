// CoreJavaCard.js
import React from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa"; // Home icon
import "./Java.css";

export default function CoreJavaCard() {
  const topics = [
    { name: "Introduction", path: "/corejava/introduction" },
    { name: "Data Types & Variables", path: "/corejava/datatypes" },
    { name: "Operators & Expressions", path: "/corejava/operators" },
    { name: "Control Flow", path: "/corejava/controlflow" },
    { name: "Methods/Functions", path: "/corejava/methods" },
    { name: "OOP Concepts", path: "/corejava/oop" },
    { name: "Inheritance & Polymorphism", path: "/corejava/inheritance" },
    { name: "Project", path: "/corejava/project" },
    { name: "Mcq", path: "/corejava/mcq" },
    { name: "Interview Q & A", path: "/corejava/interview" },
  ];

  return (
    <div className="java-page">
      {/* Back to Home button */}
      <Link to="/home" className="java-back-btn">
        <FaHome style={{ marginRight: "6px" }} /> Home
      </Link>

      <h1 className="java-title">Core Java Topics</h1>

      <div className="java-buttons">
        {topics.map((topic, idx) => (
          <Link key={idx} to={topic.path} className="java-btn">
            {topic.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
