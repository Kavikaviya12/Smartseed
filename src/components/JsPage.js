import React from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import "./JsPage.css";

function JsPage() {
  const sections = [
    { id: 1, title: "Introduction", path: "/js/introduction" },
    { id: 2, title: "Syntax & Variables", path: "/js/syntax" },
    { id: 3, title: "Data Types", path: "/js/datatypes" },
    { id: 4, title: "Operators & Expressions", path: "/js/operators" },
    { id: 5, title: "Control Flow", path: "/js/controlflow" },
    { id: 6, title: "Functions", path: "/js/functions" },
    { id: 7, title: "Objects & Arrays", path: "/js/objects-arrays" },
    { id: 8, title: "Projects / Practice", path: "/js/projects" },
    { id: 9, title: "MCQs", path: "/js/mcqs" },
    { id: 10, title: "Interview Q&A", path: "/js/interview" },
  ];

  return (
    <div className="js-page">
      <Link to="/home" className="back-btn">
        <FaHome /> Back to Home
      </Link>
      <h1>JavaScript Learning Hub</h1>
      <div className="button-grid">
        {sections.map((section) => (
          <Link key={section.id} to={section.path} className="js-btn">
            {section.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default JsPage;
