// JsObjectsAndArrays.js
import React from "react";
import { Link } from "react-router-dom";
import "./ObjectsAndArrays.css";

export default function JsObjectsAndArrays() {
  return (
    <div className="objects-page">
      {/* Back button */}
      <Link to="/javascript" className="objects-btn">⬅ Back</Link>

      <h1>JavaScript Objects & Arrays</h1>

      {/* Objects */}
      <div className="objects-box">
        <h2>Objects</h2>
        <p>Objects are collections of key-value pairs:</p>
        <pre>{`let person = {
  name: "Kaviya",
  age: 20,
  isStudent: true
};`}</pre>
        <p>Access properties using dot or bracket notation:</p>
        <pre>{`console.log(person.name);    // "Kaviya"
console.log(person['age']);   // 20`}</pre>
      </div>

      {/* Arrays */}
      <div className="objects-box">
        <h2>Arrays</h2>
        <p>Arrays store ordered lists of values:</p>
        <pre>{`let colors = ["red", "green", "blue"];
console.log(colors[0]);  // "red"`}</pre>
        <p>Arrays can store mixed types:</p>
        <pre>{`let mix = [1, "two", true, {name: "obj"}];`}</pre>
      </div>

      {/* Array Methods */}
      <div className="objects-box">
        <h2>Common Array Methods</h2>
        <pre>{`colors.push("yellow");    // add element at end
colors.pop();                // remove last element
colors.shift();              // remove first element
colors.unshift("pink");      // add element at start
colors.length;               // number of elements`}</pre>
      </div>

      {/* Object Methods */}
      <div className="objects-box">
        <h2>Common Object Methods</h2>
        <pre>{`Object.keys(person);      // ["name","age","isStudent"]
Object.values(person);      // ["Mothish",23,true]
Object.entries(person);     // [["name","Mothish"],["age",23],["isStudent",true]]`}</pre>
      </div>

      {/* Live Demo */}
      <div className="objects-box demo">
        <h2>Live Demo</h2>
        <pre>{`let user = {name: "Alice", age: 25};
let fruits = ["apple","banana"];
console.log(user.name);      // Alice
console.log(fruits[1]);      // banana`}</pre>
      </div>
    </div>
  );
}
