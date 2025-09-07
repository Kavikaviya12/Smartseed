// JsInterviewQA.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./JsInterviewQA.css";

export default function JsInterviewQA() {
  const questions = [
    { question: "What is JavaScript?", answer: "JavaScript is a versatile, high-level programming language primarily used for web development to create interactive elements on web pages." },
    { question: "What are the data types in JavaScript?", answer: "Primitive: Number, String, Boolean, Null, Undefined, Symbol, BigInt. Reference: Object, Array, Function, Date, Map, Set, etc." },
    { question: "Difference between var, let, and const?", answer: "var is function-scoped; let is block-scoped and can be updated; const is block-scoped and cannot be updated or redeclared." },
    { question: "What is 'this' keyword in JavaScript?", answer: "'this' refers to the context object in which a function is called. Global scope: window (browser) or global (Node.js)." },
    { question: "Difference between == and ===?", answer: "== compares values after type coercion, === compares both value and type." },
    { question: "What are closures?", answer: "Closures are functions that have access to their own scope, outer function scope, and global scope even after the outer function has returned." },
    { question: "Explain event bubbling in JavaScript.", answer: "Event bubbling is when an event triggered on a child element propagates up to its parent elements unless stopped using event.stopPropagation()." },
    { question: "What is hoisting?", answer: "Hoisting is JS behavior of moving declarations (variables/functions) to the top of their scope before execution." },
    { question: "Difference between null and undefined?", answer: "undefined means a variable is declared but not assigned; null represents no value." },
    { question: "What is the difference between call, apply, and bind?", answer: "call invokes with given this and arguments; apply is similar but uses array of args; bind returns a new function with fixed this." },
    { question: "What are arrow functions?", answer: "Arrow functions provide a concise syntax for writing functions and do not have their own 'this' context." },
    { question: "Difference between function declaration and expression?", answer: "Function declarations are hoisted, expressions are not. Expressions can be stored in variables." },
    { question: "What is async/await?", answer: "async/await is syntactic sugar for handling asynchronous operations with Promises in a readable way." },
    { question: "What are Promises?", answer: "Promises represent the eventual completion or failure of an asynchronous operation and its resulting value." },
    { question: "Difference between == and Object.is()?", answer: "Object.is() determines whether two values are the same value, handling edge cases like -0 and NaN correctly." },
    { question: "What is the event loop?", answer: "Event loop manages asynchronous callbacks in JavaScript, executing them after the main stack is empty." },
    { question: "Difference between synchronous and asynchronous code?", answer: "Synchronous executes sequentially, async allows non-blocking operations with callbacks, promises, or async/await." },
    { question: "What is a prototype?", answer: "Prototypes are objects from which other objects inherit properties in JavaScript." },
    { question: "Difference between call stack and task queue?", answer: "Call stack executes function calls, task queue stores asynchronous tasks to be pushed to the stack when it's empty." },
    { question: "What is JSON?", answer: "JSON (JavaScript Object Notation) is a lightweight data interchange format, used to store and exchange data." },
  ];

  const [current, setCurrent] = useState(0);

  const handleNext = () => {
    if (current < questions.length - 1) setCurrent(current + 1);
    else setCurrent(0); // loop back
  };

  const handlePrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  return (
    <div className="interview-page">
      <Link to="/javascript" className="interview-btn">⬅ Back</Link>
      <h1>JavaScript Interview Q&A</h1>

      <div className="interview-box">
        <h2>Q{current + 1}. {questions[current].question}</h2>
        <p>{questions[current].answer}</p>
      </div>

      <div className="nav-buttons">
        <button className="prev-btn" onClick={handlePrev} disabled={current === 0}>← Previous</button>
        <button className="next-btn" onClick={handleNext}>
          {current === questions.length - 1 ? "Start Over" : "Next →"}
        </button>
      </div>
    </div>
  );
}
