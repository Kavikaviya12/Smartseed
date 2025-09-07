import React, { useState } from "react";
import "./Home.css";
import { FaHome, FaTachometerAlt, FaCog, FaUser, FaSignOutAlt, FaBars,FaGraduationCap } from "react-icons/fa"; 
import { Link } from "react-router-dom";

function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const closeSidebar = () => setIsOpen(false);

  const cards = [
    { id: 1, title: "HTML", img: "https://cdn.worldvectorlogo.com/logos/html-1.svg", path: "/html" },
    { id: 2, title: "CSS", img: "https://cdn.worldvectorlogo.com/logos/css-3.svg", path: "/css" },
    { id: 3, title: "JavaScript", img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png", path: "/javascript" },
    { id: 4, title: "Java", img: "https://cdn.worldvectorlogo.com/logos/java-4.svg", path: "/java" },
    { id: 9, title: "React", img: "https://cdn.worldvectorlogo.com/logos/react-2.svg", path: "/react" },
    { id: 10, title: "Spring Boot", img: "https://cdn.worldvectorlogo.com/logos/spring-3.svg", path: "/springboot" },
    { id: 11, title: "SQL", img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original-wordmark.svg", path: "/sql" },
    { id: 12, title: "Angular", img: "https://cdn.worldvectorlogo.com/logos/angular-icon-1.svg", path: "/angular" },
  ];

  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar">
        <button className="toggle-btn" onClick={() => setIsOpen(!isOpen)}>
          <FaBars />
        </button>
        <div className="logo">
          <FaGraduationCap className="logo-icon" /> SmartSeed
        </div>
      </nav>

      {/* Overlay */}
      {isOpen && <div className="overlay" onClick={closeSidebar}></div>}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <ul className="menu">
          <li><a href="/home" onClick={closeSidebar}><FaHome /> <span>Home</span></a></li>
          <li><a href="/dashboard" onClick={closeSidebar}><FaTachometerAlt /> <span>Dashboard</span></a></li>
          <li><a href="/settings" onClick={closeSidebar}><FaCog /> <span>Settings</span></a></li>
          <li><a href="/profile" onClick={closeSidebar}><FaUser /> <span>Profile</span></a></li>
        </ul>
        <div className="logout">
          <a href="/login" onClick={closeSidebar}><FaSignOutAlt /> <span>Logout</span></a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <h1 className="page-title">Welcome to SmartSeed</h1>
        <div className="card-grid">
          {cards.map(card => (
            <div key={card.id} className="card">
              <img src={card.img} alt={card.title} />
              <h2>{card.title}</h2>
              <Link to={card.path} className="view-btn">View</Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Home;
