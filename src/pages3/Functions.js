// JsFunctions.js
import React from "react";
import { Link } from "react-router-dom";
import "./Functions.css";

export default function JsFunctions() {
  return (
    <div className="functions-page">
      {/* Back button */}
      <Link to="/javascript" className="functions-btn">⬅ Back</Link>

      <h1>JavaScript Functions</h1>

      {/* Function Basics */}
      <div className="functions-box">
        <h2>Function Basics</h2>
        <p>Functions are reusable blocks of code that can take inputs and return outputs.</p>
        <pre>{`// Function declaration
function greet(name) {
  return "Hello, " + name + "!";
}

// Function call
console.log(greet("Mothish")); // "Hello, Mothish!"`}</pre>
      </div>

      {/* Function Expressions */}
      <div className="functions-box">
        <h2>Function Expressions</h2>
        <p>Functions can also be stored in variables.</p>
        <pre>{`const add = function(a, b) {
  return a + b;
};

console.log(add(5, 3)); // 8`}</pre>
      </div>

      {/* Arrow Functions */}
      <div className="functions-box">
        <h2>Arrow Functions</h2>
        <p>Concise syntax introduced in ES6.</p>
        <pre>{`const multiply = (x, y) => x * y;

console.log(multiply(4, 3)); // 12`}</pre>
      </div>

      {/* Parameters and Default Values */}
      <div className="functions-box">
        <h2>Parameters & Default Values</h2>
        <pre>{`function greetUser(name = "Guest") {
  return "Hello, " + name;
}

console.log(greetUser());      // "Hello, Guest"
console.log(greetUser("Anna")); // "Hello, Anna"`}</pre>
      </div>

      {/* Return Values */}
      <div className="functions-box">
        <h2>Return Values</h2>
        <pre>{`function square(n) {
  return n * n;
}

console.log(square(5)); // 25`}</pre>
      </div>

      {/* Higher-Order Functions */}
      <div className="functions-box">
        <h2>Higher-Order Functions</h2>
        <p>Functions that accept other functions as arguments or return functions.</p>
        <pre>{`function greet(callback) {
  callback("Mothish");
}

greet(name => console.log("Hello, " + name)); // "Hello, Mothish!"`}</pre>
      </div>
    </div>
  );
}
