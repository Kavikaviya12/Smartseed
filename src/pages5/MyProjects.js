// Projects.js
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaGithub } from "react-icons/fa";
import "./MyProjects.css";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      desc: "A personal portfolio built using React, showcasing my skills and projects.",
      github: "https://github.com/yourname/portfolio",
    },
    {
      id: 2,
      title: "E-Commerce App",
      desc: "A shopping cart application built with React and Context API.",
      github: "https://github.com/yourname/ecommerce",
    },
    {
      id: 3,
      title: "Weather App",
      desc: "Weather forecast app using OpenWeather API and React.",
      github: "https://github.com/yourname/weatherapp",
    },
    {
      id: 4,
      title: "Quiz Application",
      desc: "MCQ quiz app built with React hooks.",
      github: "https://github.com/yourname/quizapp",
    },
  ];

  return (
    <div className="projects-page">
      {/* Back Button */}
      <Link to="/dashboard" className="projects-back-btn">
        <FaArrowLeft style={{ marginRight: "6px" }} /> Back
      </Link>

      <h1>My Projects</h1>
      <div className="projects-list">
        {projects.map((proj) => (
          <div key={proj.id} className="project-card">
            <h2>{proj.title}</h2>
            <p>{proj.desc}</p>
            <a href={proj.github} target="_blank" rel="noopener noreferrer">
              <FaGithub style={{ marginRight: "6px" }} /> View on GitHub
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
