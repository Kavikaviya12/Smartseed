import React from "react";
import { Link } from "react-router-dom";
import "./ProjectsAndPractice.css";

export default function ProjectsAndPractice() {
  return (
    <div className="projects-page">
      <Link to="/css" className="projects-btn">⬅ Back</Link>

      <h1>Projects & Practice Exercises</h1>

      {/* Project 1 */}
      <div className="projects-box">
        <h2>Project 1: Portfolio Website</h2>
        <p>
          Build a personal portfolio website using HTML, CSS, and React.
          Practice layout, styling, and responsive design.
        </p>
        <pre>{`// Example: Basic React Component
function Portfolio() {
  return <div>My Portfolio</div>;
}`}</pre>
      </div>

      {/* Project 2 */}
      <div className="projects-box">
        <h2>Project 2: To-Do List App</h2>
        <p>
          Create a To-Do List with add, delete, and mark complete functionality.
          Learn about state management and React hooks.
        </p>
        <pre>{`// Example: React useState Hook
const [tasks, setTasks] = useState([]);`}</pre>
      </div>

      {/* Project 3 */}
      <div className="projects-box">
        <h2>Project 3: Interactive Quiz</h2>
        <p>
          Build a quiz app that shows questions, tracks answers, and calculates score.
          Practice conditional rendering and event handling.
        </p>
        <pre>{`// Example: Conditional Rendering
{isCorrect ? <p>Correct!</p> : <p>Try Again</p>}`}</pre>
      </div>

      {/* Practice Exercises */}
      <div className="projects-box">
        <h2>Practice Exercises</h2>
        <ul>
          <li>Create a responsive navbar using Flexbox and Grid.</li>
          <li>Style a card component with hover effects and transitions.</li>
          <li>Build a color palette generator with JavaScript.</li>
          <li>Experiment with CSS animations like fade-in, bounce, and slide.</li>
        </ul>
      </div>

      {/* Live Demo Example */}
      <div className="projects-box demo-project">
        <h2>Live Demo Example</h2>
        <p>Hover the box below to see transitions & animations:</p>
        <div className="demo-box">Hover Me!</div>
      </div>
    </div>
  );
}
