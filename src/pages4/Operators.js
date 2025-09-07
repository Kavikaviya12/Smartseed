// Operators.js
import React from "react";
import { Link } from "react-router-dom";
import "./Operators.css";

export default function Operators() {
  return (
    <div className="corejava-page">
      <Link to="/java" className="corejava-back-btn">⬅ Back</Link>
      <h1>Java Operators & Expressions</h1>

      <div className="corejava-content">

        <h2>1. Arithmetic Operators</h2>
        <p>Used to perform basic mathematical operations:</p>
        <ul>
          <li><b>+</b> : Addition</li>
          <li><b>-</b> : Subtraction</li>
          <li><b>*</b> : Multiplication</li>
          <li><b>/</b> : Division</li>
          <li><b>%</b> : Modulus (remainder)</li>
          <li><b>++</b> : Increment</li>
          <li><b>--</b> : Decrement</li>
        </ul>
        <pre>{`int a = 10, b = 3;
System.out.println(a + b);  // 13
System.out.println(a % b);  // 1
a++;
System.out.println(a);      // 11`}</pre>

        <h2>2. Relational Operators</h2>
        <p>Used to compare values and return <b>true</b> or <b>false</b>:</p>
        <ul>
          <li><b>==</b> : Equals</li>
          <li><b>!=</b> : Not equals</li>
          <li><b>&lt;</b> : Less than</li>
          <li><b>&gt;</b> : Greater than</li>
          <li><b>&lt;=</b> : Less than or equal</li>
          <li><b>&gt;=</b> : Greater than or equal</li>
        </ul>
        <pre>{`int x = 5, y = 10;
System.out.println(x > y);  // false
System.out.println(x != y); // true`}</pre>

        <h2>3. Logical Operators</h2>
        <p>Used to combine multiple boolean expressions:</p>
        <ul>
          <li><b>&&</b> : Logical AND</li>
          <li><b>||</b> : Logical OR</li>
          <li><b>!</b>  : Logical NOT</li>
        </ul>
        <pre>{`boolean a = true, b = false;
System.out.println(a && b); // false
System.out.println(a || b); // true
System.out.println(!a);     // false`}</pre>

        <h2>4. Bitwise Operators</h2>
        <p>Operate on individual bits of integers:</p>
        <ul>
          <li><b>&</b> : AND</li>
          <li><b>|</b> : OR</li>
          <li><b>^</b> : XOR</li>
          <li><b>~</b> : NOT</li>
          <li><b>&lt;&lt;</b> : Left shift</li>
          <li><b>&gt;&gt;</b> : Right shift</li>
          <li><b>&gt;&gt;&gt;</b> : Unsigned right shift</li>
        </ul>
        <pre>{`int x = 5;        // 0101 in binary
int y = x << 1;    // 1010 -> 10
int z = x & 3;     // 0101 & 0011 -> 0001 -> 1`}</pre>

        <h2>5. Assignment Operators</h2>
        <p>Used to assign values to variables:</p>
        <ul>
          <li><b>=</b> : Simple assignment</li>
          <li><b>+=</b> : Add and assign</li>
          <li><b>-=</b> : Subtract and assign</li>
          <li><b>*=</b> : Multiply and assign</li>
          <li><b>/=</b> : Divide and assign</li>
          <li><b>%=</b> : Modulus and assign</li>
        </ul>
        <pre>{`int a = 10;
a += 5; // a = 15
a *= 2; // a = 30`}</pre>

        <h2>6. Ternary Operator</h2>
        <p>Shorthand for an if-else statement:</p>
        <pre>{`int a = 10, b = 20;
int max = (a > b) ? a : b;
System.out.println(max); // 20`}</pre>

        <h2>7. Operator Precedence</h2>
        <p>Operators have a priority that determines the order of evaluation:</p>
        <ul>
          <li>Parentheses <b>()</b> have the highest precedence</li>
          <li>Unary operators <b>++, --, !, +, -</b></li>
          <li>Arithmetic <b>*, /, %</b> before <b>+, -</b></li>
          <li>Equality <b>==, !=</b></li>
          <li>Logical <b>&&</b> before <b>||</b></li>
          <li>Assignment <b>=, +=, -=</b> last</li>
        </ul>

        <h2>8. Best Practices</h2>
        <ul>
          <li>Use parentheses to make expressions clear</li>
          <li>Prefer <b>int</b> or <b>double</b> for arithmetic</li>
          <li>Be careful with <b>==</b> for objects, use <b>.equals()</b> instead</li>
          <li>Use meaningful variable names</li>
        </ul>

      </div>
    </div>
  );
}
