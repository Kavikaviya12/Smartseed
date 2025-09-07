// Introduction.js
import React from "react";
import { Link } from "react-router-dom";
import "./JsIntroduction.css"; // we'll style it similarly to your JS pages

export default function Introduction() {
  return (
    <div className="intro-page">
      <Link to="/javascript" className="intro-btn">⬅ Back</Link>

      <h1>Introduction to JavaScript</h1>

      {/* What is JavaScript */}
      <div className="intro-box">
        <h2>What is JavaScript?</h2>
        <p>
          JavaScript (JS) is a lightweight, interpreted programming language that 
          enables you to create dynamic and interactive web content. It runs on 
          the client-side (browser) as well as on the server-side (Node.js).
        </p>
        <pre>{`console.log("Hello, JavaScript!");`}</pre>
      </div>

      {/* History */}
      <div className="intro-box">
        <h2>History & Evolution</h2>
        <ul>
          <li>Created by Brendan Eich in 1995 at Netscape.</li>
          <li>Originally called Mocha, then LiveScript, finally JavaScript.</li>
          <li>ECMAScript standardization started in 1997.</li>
          <li>Modern versions: ES6 (2015) introduced let, const, arrow functions, classes, modules, etc.</li>
        </ul>
      </div>

      {/* Where JS Runs */}
      <div className="intro-box">
        <h2>Where Does JS Run?</h2>
        <ul>
          <li>Web browsers (Chrome, Firefox, Safari, Edge)</li>
          <li>Server-side with Node.js</li>
          <li>Mobile apps (React Native, Ionic)</li>
          <li>Desktop apps (Electron)</li>
        </ul>
      </div>

      {/* Why Use JS */}
      <div className="intro-box">
        <h2>Why Learn JavaScript?</h2>
        <ul>
          <li>Creates interactive web pages and user interfaces.</li>
          <li>High demand in front-end and full-stack development.</li>
          <li>Large ecosystem of libraries and frameworks (React, Vue, Angular).</li>
          <li>Can run on client and server (full-stack development).</li>
        </ul>
      </div>

      {/* Live Demo */}
      <div className="intro-box demo-live">
        <h2>Live Demo</h2>
        <p>Click the button to see a JS alert:</p>
        <button
          onClick={() => alert("Hello, welcome to JavaScript!")}
          className="demo-btn"
        >
          Click Me!
        </button>
      </div>
    </div>
  );
}
