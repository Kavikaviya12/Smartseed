// JsDataTypes.js
import React from "react";
import { Link } from "react-router-dom";
import "./DataTypes.css";

export default function JsDataTypes() {
  return (
    <div className="datatype-page">
      {/* Back button */}
      <Link to="/javascript" className="datatype-btn">⬅ Back</Link>

      <h1>JavaScript Data Types</h1>

      {/* Primitive Data Types */}
      <div className="datatype-box">
        <h2>Primitive Data Types</h2>
        <p>JavaScript has several primitive types which store single values:</p>
        <ul>
          <li><b>Number:</b> represents numeric values (integer & float)</li>
          <li><b>String:</b> sequence of characters, enclosed in quotes</li>
          <li><b>Boolean:</b> true or false</li>
          <li><b>Undefined:</b> variable declared but not assigned</li>
          <li><b>Null:</b> represents "no value"</li>
          <li><b>Symbol:</b> unique and immutable identifier</li>
          <li><b>BigInt:</b> for integers larger than Number.MAX_SAFE_INTEGER</li>
        </ul>
        <pre>{`let age = 25;            // Number
let name = "Mothish";      // String
let isStudent = true;      // Boolean
let city;                  // Undefined
let salary = null;         // Null
let id = Symbol("id");     // Symbol
let bigNum = 9007199254740991n; // BigInt`}</pre>
      </div>

      {/* Reference Data Types */}
      <div className="datatype-box">
        <h2>Reference (Non-Primitive) Data Types</h2>
        <p>Reference types store collections of values or more complex entities:</p>
        <ul>
          <li><b>Object:</b> key-value pairs</li>
          <li><b>Array:</b> ordered list of values</li>
          <li><b>Function:</b> reusable block of code</li>
          <li><b>Date, RegExp, Map, Set, etc.</b></li>
        </ul>
        <pre>{`let person = { name: "Mothish", age: 23 }; // Object
let colors = ["red", "green", "blue"];        // Array
function greet() { console.log("Hello!"); }  // Function`}</pre>
      </div>

      {/* Type Checking */}
      <div className="datatype-box">
        <h2>Type Checking</h2>
        <p>Use <code>typeof</code> to check the type of a variable:</p>
        <pre>{`console.log(typeof age);       // "number"
console.log(typeof name);      // "string"
console.log(typeof colors);    // "object"
console.log(typeof greet);     // "function"`}</pre>
      </div>

      {/* Type Conversion */}
      <div className="datatype-box">
        <h2>Type Conversion</h2>
        <p>Convert data between types:</p>
        <pre>{`let num = "42";
let convertedNum = Number(num);  // string -> number

let boolStr = true;
let str = String(boolStr);       // boolean -> string

let strNum = "100";
let n = parseInt(strNum);        // string -> number
let f = parseFloat("3.14");      // string -> float`}</pre>
      </div>

      {/* Live Demo */}
      <div className="datatype-box demo">
        <h2>Live Demo</h2>
        <p>Example:</p>
        <pre>{`let a = 10;
let b = "20";
console.log(a + Number(b)); // 30`}</pre>
      </div>
    </div>
  );
}
