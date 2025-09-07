import React from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import "./CssPage.css";

function CssPage() {
  const sections = [
    { id: 1, title: "Introduction", path: "/css/introduction" },
    { id: 2, title: "Syntax & Selectors", path: "/css/syntax" },
    { id: 3, title: "Colors & Backgrounds", path: "/css/colors" },
    { id: 4, title: "Box Model", path: "/css/boxmodel" },
    { id: 5, title: "Text & Fonts", path: "/css/text" },
    { id: 6, title: "Flexbox", path: "/css/flexbox" },
    { id: 7, title: "Grid Layout", path: "/css/grid" },
    { id: 8, title: "Positioning & Display", path: "/css/positioning" },
    { id: 9, title: "Animations & Transitions", path: "/css/animations" },
    { id: 10, title: "Projects / Practice", path: "/css/projects" },
  ];

  return (
    <div className="css-page">
      <Link to="/home" className="back-btn">
        <FaHome /> Back to Home
      </Link>
      <h1>CSS Learning Hub</h1>
      <div className="button-grid">
        {sections.map((section) => (
          <Link key={section.id} to={section.path} className="css-btn">
            {section.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CssPage;
