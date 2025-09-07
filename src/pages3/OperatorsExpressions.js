// JsOperatorsExpressions.js
import React from "react";
import { Link } from "react-router-dom";
import "./OperatorsExpressions.css";

export default function JsOperatorsExpressions() {
  return (
    <div className="operators-page">
      {/* Back button */}
      <Link to="/javascript" className="operators-btn">⬅ Back</Link>

      <h1>JavaScript Operators & Expressions</h1>

      {/* Arithmetic Operators */}
      <div className="operators-box">
        <h2>Arithmetic Operators</h2>
        <p>Used to perform mathematical calculations.</p>
        <ul>
          <li><b>+</b> Addition</li>
          <li><b>-</b> Subtraction</li>
          <li><b>*</b> Multiplication</li>
          <li><b>/</b> Division</li>
          <li><b>%</b> Modulus (remainder)</li>
          <li><b>++</b> Increment</li>
          <li><b>--</b> Decrement</li>
        </ul>
        <pre>{`let a = 10;
let b = 3;
console.log(a + b); // 13
console.log(a % b); // 1`}</pre>
      </div>

      {/* Assignment Operators */}
      <div className="operators-box">
        <h2>Assignment Operators</h2>
        <p>Used to assign values to variables.</p>
        <ul>
          <li>= : Assign</li>
          <li>+= : Add and assign</li>
          <li>-= : Subtract and assign</li>
          <li>*= : Multiply and assign</li>
          <li>/= : Divide and assign</li>
          <li>%= : Modulus and assign</li>
        </ul>
        <pre>{`let x = 5;
x += 3; // x = 8
x *= 2; // x = 16`}</pre>
      </div>

      {/* Comparison Operators */}
      <div className="operators-box">
        <h2>Comparison Operators</h2>
        <p>Used to compare values, returning <b>true</b> or <b>false</b>.</p>
        <ul>
          <li>== : Equal to</li>
          <li>=== : Strict equal (value + type)</li>
          <li>!= : Not equal</li>
          <li>!== : Strict not equal</li>
          <li>&lt; : Less than</li>
          <li>&gt; : Greater than</li>
          <li>&lt;= : Less than or equal</li>
          <li>&gt;= : Greater than or equal</li>
        </ul>
        <pre>{`console.log(5 == "5"); // true
console.log(5 === "5"); // false`}</pre>
      </div>

      {/* Logical Operators */}
      <div className="operators-box">
        <h2>Logical Operators</h2>
        <p>Used to combine boolean expressions.</p>
        <ul>
          <li>&& : AND</li>
          <li>|| : OR</li>
          <li>! : NOT</li>
        </ul>
        <pre>{`let a = true, b = false;
console.log(a && b); // false
console.log(a || b); // true
console.log(!a);     // false`}</pre>
      </div>

      {/* Ternary / Conditional Operator */}
      <div className="operators-box">
        <h2>Ternary Operator</h2>
        <p>A short-hand for if-else statements.</p>
        <pre>{`let age = 18;
let status = (age >= 18) ? "Adult" : "Minor";
console.log(status); // "Adult"`}</pre>
      </div>

      {/* Expressions */}
      <div className="operators-box">
        <h2>Expressions</h2>
        <p>An expression is any valid unit of code that resolves to a value.</p>
        <pre>{`let x = 5 + 3; // 8 (arithmetic expression)
let y = "Hello " + "World"; // "Hello World" (string expression)
let z = (10 > 5); // true (comparison expression)`}</pre>
      </div>

      {/* Live Demo */}
      <div className="operators-box demo">
        <h2>Live Demo</h2>
        <pre>{`let a = 10;
let b = 3;
console.log(a + b);      // 13
console.log(a > b && b>0); // true
let status = (a > b) ? "a is bigger" : "b is bigger";
console.log(status);      // "a is bigger"`}</pre>
      </div>
    </div>
  );
}
