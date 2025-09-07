import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "./HtmlPage.css";

function HtmlPage() {
  const sections = [
    { id: 1, title: "Introduction", path: "/html/introduction" },
    { id: 2, title: "Evolution", path: "/html/evolution" },
    { id: 3, title: "Elements", path: "/html/elements" },
    { id: 4, title: "Attributes", path: "/html/attributes" },
    { id: 5, title: "Forms", path: "/html/forms" },
    { id: 6, title: "Tables", path: "/html/tables" },
    { id: 7, title: "Media", path: "/html/media" },
    { id: 8, title: "Projects", path: "/html/projects" },
    { id: 9, title: "MCQ Questions", path: "/html/mcq" },
    { id: 10, title: "Interview Q&A", path: "/html/interview" },
  ];

  return (
    <div className="html-page">
      {/* 🔙 Back Button */}
      <div className="back-container">
        <Link to="/home" className="back-btn">
          <FaArrowLeft style={{ marginRight: "6px" }} />
           Back to Home
        </Link>
     </div>


      <div className="home-container">
        <h1>HTML Learning Hub</h1>
        <div className="button-grid">
          {sections.map((section) => (
            <Link key={section.id} to={section.path} className="html-btn">
              {section.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HtmlPage;
