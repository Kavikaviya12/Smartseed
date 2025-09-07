import React from "react";
import { Link } from "react-router-dom";
import "./SyntaxAndVariables.css";

export default function JsSyntaxAndVariables() {
  return (
    <div className="js-syntax-page">
      {/* Back button */}
      <Link to="/javascript" className="js-syntax-btn">⬅ Back</Link>

      <h1>JavaScript Syntax & Variables</h1>

      {/* JS Syntax */}
      <div className="js-syntax-box">
        <h2>JavaScript Syntax</h2>
        <p>
          JavaScript statements consist of <b>expressions</b>, <b>operators</b>, and <b>keywords</b>.
          Statements end with a semicolon <code>;</code> (optional in modern JS).
        </p>
        <pre>{`// Simple JS statement
let name = "Mothish";
console.log("Hello, " + name);`}</pre>
        <p>JS supports comments:</p>
        <pre>{`// Single-line comment
/* Multi-line comment */`}</pre>
      </div>

      {/* Variables */}
      <div className="js-syntax-box">
        <h2>JavaScript Variables</h2>
        <p>Variables are used to store data values. JS has three main keywords:</p>
        <ul>
          <li><b>var:</b> function-scoped, older way to declare variables</li>
          <li><b>let:</b> block-scoped, modern way for mutable variables</li>
          <li><b>const:</b> block-scoped, cannot be reassigned</li>
        </ul>
        <pre>{`var x = 10;      // function-scoped
let y = 20;      // block-scoped
const z = 30;    // block-scoped, constant`}</pre>
      </div>

      {/* Data Types */}
      <div className="js-syntax-box">
        <h2>Data Types</h2>
        <p>JS has several types:</p>
        <ul>
          <li>String: <code>"Hello"</code></li>
          <li>Number: <code>42</code></li>
          <li>Boolean: <code>true</code> / <code>false</code></li>
          <li>Array: <code>[1, 2, 3]</code></li>
          <li>Object: <code>{`{ name: "Mothish", age: 25 }`}</code></li>
          <li>Null & Undefined</li>
        </ul>
        <pre>{`let message = "Hello World";
let age = 25;
let isStudent = true;
let colors = ["red", "green", "blue"];
let person = { name: "Mothish", age: 25 };`}</pre>
      </div>

      {/* Operators */}
      <div className="js-syntax-box">
        <h2>Operators</h2>
        <p>JS uses operators to perform operations:</p>
        <ul>
          <li>Arithmetic: <code>+ - * / %</code></li>
          <li>Assignment: <code>= += -=</code></li>
          <li>Comparison: <code>== === != !== &gt; &lt;=&gt;</code></li>
          <li>Logical: <code>&& || !</code></li>
        </ul>
        <pre>{`let a = 5;
let b = 3;
console.log(a + b);  // 8
console.log(a > b);  // true`}</pre>
      </div>

      {/* Live Demo */}
      <div className="js-syntax-box demo">
        <h2>Live Demo</h2>
        <p>Open your browser console to see output:</p>
        <pre>{`let name = "Mothish";
const age = 25;
console.log("Name: " + name + ", Age: " + age);`}</pre>
      </div>
    </div>
  );
}
