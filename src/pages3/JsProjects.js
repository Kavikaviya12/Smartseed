// JsProjects.js
import React from "react";
import { Link } from "react-router-dom";
import "./JsProjects.css";

export default function JsProjects() {
  return (
    <div className="projects-page">
      {/* Back button */}
      <Link to="/javascript" className="projects-btn">⬅ Back</Link>

      <h1>JavaScript Projects & Practice</h1>

      {/* Project 1 */}
      <div className="projects-box">
        <h2>Calculator App</h2>
        <p>Create a simple calculator that can perform basic arithmetic operations: +, -, *, /.</p>
        <ul>
          <li>Practice DOM manipulation</li>
          <li>Use event listeners for button clicks</li>
          <li>Update input/output dynamically</li>
        </ul>
        <button className="demo-box">Try Demo</button>
      </div>

      {/* Project 2 */}
      <div className="projects-box">
        <h2>To-Do List</h2>
        <p>Build a to-do list application to add, remove, and mark tasks as done.</p>
        <ul>
          <li>Use arrays to store tasks</li>
          <li>Practice local storage for persistence</li>
          <li>DOM updates with JavaScript</li>
        </ul>
        <button className="demo-box">Try Demo</button>
      </div>

      {/* Project 3 */}
      <div className="projects-box">
        <h2>Quiz App</h2>
        <p>Develop a multiple-choice quiz app with score tracking.</p>
        <ul>
          <li>Use objects/arrays to store questions</li>
          <li>Dynamic rendering with JavaScript</li>
          <li>Display final score at the end</li>
        </ul>
        <button className="demo-box">Try Demo</button>
      </div>

      {/* Practice Exercises */}
      <div className="projects-box">
        <h2>Practice Exercises</h2>
        <ul>
          <li>Write functions to reverse a string</li>
          <li>Sum numbers in an array</li>
          <li>Filter even/odd numbers from a list</li>
          <li>Implement a simple countdown timer</li>
        </ul>
        <button className="demo-box">Start Practicing</button>
      </div>
    </div>
  );
}
