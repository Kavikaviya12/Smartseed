// DataTypes.js
import React from "react";
import { Link } from "react-router-dom";
import "./DataTypes.css";

export default function DataTypes() {
  return (
    <div className="corejava-page">
      <Link to="/java" className="corejava-back-btn">⬅ Back</Link>
      <h1>Data Types & Variables</h1>

      <div className="corejava-content">
        <h2>1. Primitive Data Types</h2>
        <p>Java provides 8 primitive data types which store simple values directly:</p>
        <ul>
          <li><b>byte:</b> 8-bit integer, range -128 to 127</li>
          <li><b>short:</b> 16-bit integer, range -32,768 to 32,767</li>
          <li><b>int:</b> 32-bit integer, most commonly used</li>
          <li><b>long:</b> 64-bit integer, range -9,223,372,036,854,775,808 to 9,223,372,036,854,775,807</li>
          <li><b>float:</b> 32-bit floating point, single precision</li>
          <li><b>double:</b> 64-bit floating point, double precision, default for decimals</li>
          <li><b>char:</b> 16-bit Unicode character</li>
          <li><b>boolean:</b> true or false</li>
        </ul>

        <h2>2. Reference Data Types</h2>
        <p>Reference types store objects, arrays, classes, and interfaces. They point to memory addresses instead of storing actual values.</p>
        <ul>
          <li><b>Class:</b> Template to create objects</li>
          <li><b>Array:</b> Stores multiple values of same type</li>
          <li><b>Interface:</b> Abstract type defining methods</li>
          <li><b>Enum:</b> Predefined set of constants</li>
        </ul>

        <h2>3. Wrapper Classes</h2>
        <p>Primitive types have corresponding wrapper classes in Java:</p>
        <ul>
          <li>byte → Byte</li>
          <li>short → Short</li>
          <li>int → Integer</li>
          <li>long → Long</li>
          <li>float → Float</li>
          <li>double → Double</li>
          <li>char → Character</li>
          <li>boolean → Boolean</li>
        </ul>
        <p>Wrapper classes are useful for collections, type conversions, and utility methods.</p>

        <h2>4. Variables</h2>
        <p>Variables are containers to store data. Rules:</p>
        <ul>
          <li>Must have a name and type</li>
          <li>Name cannot start with a digit, and cannot use reserved keywords</li>
          <li>Can be initialized during declaration or later</li>
        </ul>

        <h2>5. Example Usage</h2>
        <pre>{`// Primitive variables
int age = 25;
double salary = 45000.50;
char grade = 'A';
boolean isStudent = true;

// Reference variable
String name = "Mothish";

// Array
int[] marks = {90, 85, 78};

// Using wrapper class
Integer count = 100;
Boolean status = Boolean.TRUE;`}</pre>

        <h2>6. Best Practices</h2>
        <ul>
          <li>Use the most memory-efficient type that fits the data</li>
          <li>Use descriptive variable names</li>
          <li>Prefer `int` over `long` unless needed</li>
          <li>Always initialize variables</li>
          <li>Use constants (`final`) for unchanging values</li>
        </ul>

        <h2>7. Constant Variables</h2>
        <p>Use <b>final</b> keyword to declare constants:</p>
        <pre>{`final double PI = 3.14159;
final int MAX_USERS = 100;`}</pre>

        <h2>8. Type Casting</h2>
        <p>Converting one type to another:</p>
        <ul>
          <li><b>Implicit Casting:</b> smaller type → larger type (safe)</li>
          <li><b>Explicit Casting:</b> larger type → smaller type (may lose data)</li>
        </ul>
        <pre>{`int x = 10;
double y = x; // implicit casting

double a = 9.78;
int b = (int) a; // explicit casting`}</pre>

      </div>
    </div>
  );
}
