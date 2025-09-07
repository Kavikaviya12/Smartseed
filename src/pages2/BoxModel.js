import React from "react";
import { Link } from "react-router-dom";
import "./BoxModel.css";

export default function BoxModel() {
  return (
    <div className="boxmodel-page">
      <Link to="/css" className="boxmodel-btn">⬅ Back</Link>
      <h1>CSS Box Model</h1>

      {/* Intro Section */}
      <div className="boxmodel-box">
        <h2>What is the Box Model?</h2>
        <p>
          In CSS, every element is treated as a rectangular <strong>box</strong>.  
          The <strong>Box Model</strong> describes how width, height, padding, border, and margin work together to determine the final space an element takes up on a web page.
        </p>
        <p>It consists of <strong>4 parts (inside → outside)</strong>:</p>
        <ul>
          <li><strong>Content:</strong> The text, image, or content inside the element.</li>
          <li><strong>Padding:</strong> Space between the content and border.</li>
          <li><strong>Border:</strong> A line wrapping around padding and content.</li>
          <li><strong>Margin:</strong> Empty space outside the border that separates elements.</li>
        </ul>
      </div>

      {/* Diagram Section */}
      <div className="boxmodel-box">
        <h2>Visual Representation</h2>
        <div className="boxmodel-demo">
          Content
        </div>
        <p className="note">
          (Grey = Content, Light Blue = Padding, Orange = Border, Yellow = Margin)
        </p>
      </div>

      {/* Code Example */}
      <div className="boxmodel-box">
        <h2>Basic Example</h2>
        <pre>
{`div {
  width: 200px;         /* content width */
  height: 100px;        /* content height */
  padding: 20px;        /* inner spacing */
  border: 5px solid orange;
  margin: 15px;         /* outer spacing */
}`}
        </pre>
      </div>

      {/* Detailed Explanation */}
      <div className="boxmodel-box">
        <h2>Breaking it Down</h2>
        <ul>
          <li><strong>Total Width</strong> = Content width + Padding (left + right) + Border (left + right) + Margin (left + right)</li>
          <li><strong>Total Height</strong> = Content height + Padding (top + bottom) + Border (top + bottom) + Margin (top + bottom)</li>
          <li>
            Example: If a box has <code>width: 200px; padding: 10px; border: 5px; margin: 20px;</code>,  
            then total width = <strong>200 + 20 + 10 + 40 = 270px</strong>.
          </li>
        </ul>
      </div>

      {/* Box Sizing */}
      <div className="boxmodel-box">
        <h2>Box Sizing</h2>
        <p>
          By default, CSS uses <strong>content-box</strong>, which means width/height only apply to the content area.
          Padding and border are added outside, increasing total size.
        </p>
        <pre>
{`div {
  box-sizing: content-box;   /* Default */
}

div.alt {
  box-sizing: border-box;    /* Includes padding & border inside width/height */
}`}
        </pre>
        <p>
           <strong>border-box</strong> is widely used because it makes layout easier — the element’s declared
          width and height remain consistent.
        </p>
      </div>

      {/* Margin Collapsing */}
      <div className="boxmodel-box">
        <h2>Margin Collapsing</h2>
        <p>
          Vertical margins between two block elements may collapse into a single margin.
        </p>
        <pre>
{`p {
  margin: 20px 0;
}

h1 {
  margin: 30px 0;
}`}
        </pre>
        <p>
          Instead of <strong>20px + 30px = 50px</strong>, the actual margin is <strong>30px</strong> (the larger one).
        </p>
      </div>

      {/* Tips Section */}
      <div className="boxmodel-box">
        <h2>Tips</h2>
        <ul>
          <li>Use <code>box-sizing: border-box;</code> for simpler layouts.</li>
          <li>Remember: padding adds space <em>inside</em>, margin adds space <em>outside</em>.</li>
          <li>Use developer tools (F12 → Inspect Element) to visualize the box model in browsers.</li>
          <li>Combine margins carefully to avoid unexpected collapsing.</li>
        </ul>
      </div>
    </div>
  );
}
