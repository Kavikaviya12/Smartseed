import React from "react";
import { Link } from "react-router-dom";
import "./Introduction.css";

export default function Introduction() {
  return (
    <div className="corejava-page">
      <Link to="/java" className="corejava-back-btn">⬅ Back</Link>
      <h1>Introduction to Core Java</h1>

      <div className="corejava-content">
        <h2>What is Java?</h2>
        <p>
          Java is a high-level, class-based, object-oriented programming language
          that is designed to have as few implementation dependencies as possible.
          It was developed by Sun Microsystems in 1995 and is now maintained by Oracle.
        </p>

        <h2>Why Java?</h2>
        <ul>
          <li>Platform independent: "Write Once, Run Anywhere" (WORA)</li>
          <li>Strong memory management with Garbage Collection</li>
          <li>Robust and secure</li>
          <li>Supports multithreading</li>
          <li>Large community and ecosystem</li>
        </ul>

        <h2>Core Java vs Advanced Java</h2>
        <p>
          Core Java focuses on the fundamental concepts and APIs of the Java language,
          such as OOP, collections, exception handling, multithreading, and I/O.
          Advanced Java includes topics like Servlets, JSP, Hibernate, Spring, and web services.
        </p>

        <h2>Key Features of Core Java</h2>
        <ul>
          <li>Object-Oriented Programming (OOP) concepts</li>
          <li>Platform independent and portable</li>
          <li>Automatic memory management with Garbage Collection</li>
          <li>Rich standard library and APIs</li>
          <li>Secure and robust language</li>
        </ul>

        <h2>Example Program</h2>
        <pre>{`public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, Core Java!");
    }
}`}</pre>

        <h2>Summary</h2>
        <p>
          Core Java provides the foundation for Java programming and is essential
          for understanding the advanced frameworks and enterprise development.
        </p>
      </div>
    </div>
  );
}
