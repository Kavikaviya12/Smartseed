// InterviewQA.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Interview Q&A.css";

export default function InterviewQA() {
  const qaList = [
    {
      question: "What is Java?",
      answer: "Java is a high-level, class-based, object-oriented programming language that is designed to have as few implementation dependencies as possible."
    },
    {
      question: "What is JVM?",
      answer: "JVM (Java Virtual Machine) is an engine that provides a runtime environment to execute Java bytecode."
    },
    {
      question: "What is JDK and JRE?",
      answer: "JDK (Java Development Kit) is a software development kit for Java, which includes JRE and development tools. JRE (Java Runtime Environment) allows running Java programs."
    },
    {
      question: "What are the main features of Java?",
      answer: "Key features: Object-Oriented, Platform Independent, Simple, Secure, Robust, Multithreaded, High Performance, Distributed."
    },
    {
      question: "What is the difference between JDK, JRE, and JVM?",
      answer: "JVM runs bytecode, JRE provides environment to run Java programs, JDK provides tools for Java development."
    },
    {
      question: "What is an object in Java?",
      answer: "An object is an instance of a class that has state (attributes) and behavior (methods)."
    },
    {
      question: "What is a class in Java?",
      answer: "A class is a blueprint or template for creating objects."
    },
    {
      question: "What is inheritance in Java?",
      answer: "Inheritance is a mechanism in which one class acquires the properties and behaviors of another class."
    },
    {
      question: "What is polymorphism in Java?",
      answer: "Polymorphism allows objects to be treated as instances of their parent class, supporting multiple forms (method overloading and overriding)."
    },
    {
      question: "What is encapsulation?",
      answer: "Encapsulation is the technique of wrapping data (variables) and code (methods) together as a single unit and restricting access via access modifiers."
    },
    {
      question: "What is abstraction?",
      answer: "Abstraction is the process of hiding implementation details and showing only functionality to the user."
    },
    {
      question: "What are interfaces in Java?",
      answer: "Interfaces are abstract types that allow multiple inheritance and define a contract that implementing classes must follow."
    },
    {
      question: "What is method overloading?",
      answer: "Method overloading allows multiple methods in the same class with the same name but different parameters."
    },
    {
      question: "What is method overriding?",
      answer: "Method overriding allows a subclass to provide a specific implementation of a method already defined in its parent class."
    },
    {
      question: "What is a constructor?",
      answer: "A constructor is a special method used to initialize objects of a class."
    },
    {
      question: "What is the difference between abstract class and interface?",
      answer: "Abstract class can have both abstract and concrete methods, constructors, and state. Interface only defines abstract methods and constants (Java 8+ allows default and static methods)."
    },
    {
      question: "What is the difference between '==’ and 'equals()' in Java?",
      answer: "'==' checks reference equality, while 'equals()' checks logical equality of objects."
    },
    {
      question: "What is the difference between ArrayList and LinkedList?",
      answer: "ArrayList uses dynamic array for storage; fast for indexing but slow for insertions/removals in middle. LinkedList uses nodes; fast insertions/removals but slow indexing."
    },
    {
      question: "What is multithreading?",
      answer: "Multithreading allows concurrent execution of two or more threads, enabling efficient CPU utilization."
    },
    {
      question: "What is the difference between checked and unchecked exceptions?",
      answer: "Checked exceptions are checked at compile-time (e.g., IOException), unchecked exceptions are runtime exceptions (e.g., NullPointerException)."
    },
  ];

  const [current, setCurrent] = useState(0);

  const handleNext = () => {
    if (current < qaList.length - 1) setCurrent(prev => prev + 1);
  };
  const handlePrev = () => {
    if (current > 0) setCurrent(prev => prev - 1);
  };

  return (
    <div className="corejava-page">
      <Link to="/java" className="back-btn">⬅ Home</Link>
      <h1>Core Java Interview Q&A</h1>

      <div className="corejava-topic-page">
        <div className="corejava-content">
          <h2>Q{current + 1}: {qaList[current].question}</h2>
          <p>{qaList[current].answer}</p>
        </div>

        <div className="nav-buttons">
          <button className="prev-btn" onClick={handlePrev} disabled={current === 0}>
            Previous
          </button>
          <button className="next-btn" onClick={handleNext} disabled={current === qaList.length - 1}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
