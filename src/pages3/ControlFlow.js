// JsControlFlow.js
import React from "react";
import { Link } from "react-router-dom";
import "./ControlFlow.css";

export default function JsControlFlow() {
  return (
    <div className="controlflow-page">
      {/* Back button */}
      <Link to="/javascript" className="controlflow-btn">⬅ Back</Link>

      <h1>JavaScript Control Flow</h1>

      {/* If...Else */}
      <div className="controlflow-box">
        <h2>If...Else Statement</h2>
        <p>Executes code blocks based on a condition:</p>
        <pre>{`let age = 18;

if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}`}</pre>
      </div>

      {/* Else If */}
      <div className="controlflow-box">
        <h2>Else If Statement</h2>
        <p>Multiple conditions can be checked sequentially:</p>
        <pre>{`let score = 75;

if (score >= 90) {
  console.log("Grade A");
} else if (score >= 75) {
  console.log("Grade B");
} else {
  console.log("Grade C");
}`}</pre>
      </div>

      {/* Switch Statement */}
      <div className="controlflow-box">
        <h2>Switch Statement</h2>
        <p>Selects code block to execute based on value:</p>
        <pre>{`let day = 3;

switch(day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Other day");
}`}</pre>
      </div>

      {/* Loops */}
      <div className="controlflow-box">
        <h2>Loops</h2>
        <p>Repeat code using loops:</p>
        <ul>
          <li><b>for:</b> iterate known times</li>
          <li><b>while:</b> loop while condition is true</li>
          <li><b>do...while:</b> execute at least once, then check condition</li>
        </ul>
        <pre>{`// for loop
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// while loop
let j = 0;
while (j < 5) {
  console.log(j);
  j++;
}

// do...while loop
let k = 0;
do {
  console.log(k);
  k++;
} while (k < 5);`}</pre>
      </div>

      {/* Break & Continue */}
      <div className="controlflow-box">
        <h2>Break & Continue</h2>
        <p>Control loop execution:</p>
        <pre>{`for (let i = 0; i < 5; i++) {
  if (i === 3) break;      // stops the loop
  console.log(i);
}

for (let i = 0; i < 5; i++) {
  if (i === 2) continue;   // skips iteration
  console.log(i);
}`}</pre>
      </div>
    </div>
  );
}
