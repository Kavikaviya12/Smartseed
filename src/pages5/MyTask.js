// MyTasks.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa"; // home icon
import "./MyTask.css";

export default function MyTasks() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Finish Java assignment", completed: false },
    { id: 2, text: "Prepare for interview questions", completed: false },
    { id: 3, text: "Revise OOP concepts", completed: false },
    { id: 4, text: "Work on mini project", completed: false },
  ]);

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="tasks-page">
      {/* Back Button */}
      <Link to="/dashboard" className="tasks-back-btn">
        <FaHome style={{ marginRight: "6px" }} /> Back
      </Link>

      <h1>📋 My Tasks</h1>
      <div className="tasks-list">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task-card ${task.completed ? "completed" : ""}`}
            onClick={() => toggleTask(task.id)}
          >
            {task.text}
          </div>
        ))}
      </div>
    </div>
  );
}
