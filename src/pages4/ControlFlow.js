// ControlFlow.js
import React from "react";
import { Link } from "react-router-dom";
import "./ControlFlow.css";

export default function ControlFlow() {
  return (
    <div className="corejava-page">
      <Link to="/java" className="corejava-back-btn">⬅ Back</Link>
      <h1>Java Control Flow Statements</h1>

      <div className="corejava-content">

        <h2>1. If Statement</h2>
        <p>Executes a block of code if the condition is true.</p>
        <pre>{`int age = 20;
if(age >= 18){
    System.out.println("You are an adult.");
}`}</pre>

        <h2>2. If-Else Statement</h2>
        <p>Executes one block if condition is true, another if false.</p>
        <pre>{`int age = 16;
if(age >= 18){
    System.out.println("Adult");
} else {
    System.out.println("Minor");
}`}</pre>

        <h2>3. Else-If Ladder</h2>
        <p>Used for multiple conditions.</p>
        <pre>{`int marks = 85;
if(marks >= 90){
    System.out.println("Grade A");
} else if(marks >= 75){
    System.out.println("Grade B");
} else if(marks >= 60){
    System.out.println("Grade C");
} else {
    System.out.println("Fail");
}`}</pre>

        <h2>4. Switch Statement</h2>
        <p>Used to select one of many code blocks based on a value.</p>
        <pre>{`int day = 3;
switch(day){
    case 1: System.out.println("Monday"); break;
    case 2: System.out.println("Tuesday"); break;
    case 3: System.out.println("Wednesday"); break;
    case 4: System.out.println("Thursday"); break;
    default: System.out.println("Weekend");
}`}</pre>

        <h2>5. While Loop</h2>
        <p>Repeats a block while the condition is true.</p>
        <pre>{`int i = 1;
while(i <= 5){
    System.out.println(i);
    i++;
}`}</pre>

        <h2>6. Do-While Loop</h2>
        <p>Executes the block at least once, then checks the condition.</p>
        <pre>{`int i = 1;
do{
    System.out.println(i);
    i++;
} while(i <= 5);`}</pre>

        <h2>7. For Loop</h2>
        <p>Best for known number of iterations.</p>
        <pre>{`for(int i=1; i<=5; i++){
    System.out.println(i);
}`}</pre>

        <h2>8. Nested Loops</h2>
        <p>Loops inside loops, useful for matrices, patterns, etc.</p>
        <pre>{`for(int i=1; i<=3; i++){
    for(int j=1; j<=3; j++){
        System.out.println(i + "," + j);
    }
}`}</pre>

        <h2>9. Break Statement</h2>
        <p>Exits the loop immediately.</p>
        <pre>{`for(int i=1; i<=5; i++){
    if(i==3) break;
    System.out.println(i);
} // Output: 1 2`}</pre>

        <h2>10. Continue Statement</h2>
        <p>Skips current iteration and continues with next.</p>
        <pre>{`for(int i=1; i<=5; i++){
    if(i==3) continue;
    System.out.println(i);
} // Output: 1 2 4 5`}</pre>

        <h2>11. Best Practices</h2>
        <ul>
          <li>Keep control blocks simple and readable.</li>
          <li>Use braces <b>{`{}`}</b> even for single-line statements.</li>
          <li>Avoid deeply nested loops if possible.</li>
          <li>Use <b>switch</b> instead of multiple else-if for better readability.</li>
          <li>Always ensure loops have exit conditions to avoid infinite loops.</li>
        </ul>

      </div>
    </div>
  );
}
