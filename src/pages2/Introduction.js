import React from "react";
import { Link } from "react-router-dom";
import "./Introduction.css"; // same folder so ./ is enough

export default function Introduction() {
  return (
    <div className="intro-page">
      {/* Back button top-left */}
      <Link to="/css" className="intro-btn">⬅ Back</Link>

      <h1>CSS Introduction</h1>

      <div className="intro-grid">
        <div className="intro-box">
          <p>
            CSS (Cascading Style Sheets) is a stylesheet language used to
            control the presentation of HTML elements. It allows you to style
            web pages by changing colors, fonts, spacing, layout, and other
            visual aspects.
          </p>
          <p>
            CSS works together with HTML and JavaScript. While HTML defines the
            structure of a web page, CSS defines how it looks, and JavaScript
            adds interactivity.
          </p>
        </div>

        <div className="intro-box">
          <h2>Benefits of CSS</h2>
          <ul>
            <li>Separation of content and design</li>
            <li>Consistent styling across multiple web pages</li>
            <li>Improved website performance by reducing inline styles</li>
            <li>Responsive layouts for different devices</li>
          </ul>
        </div>

        <div className="intro-box">
          <h2>Ways to apply CSS</h2>
          <ul>
            <li>
              <b>Inline CSS:</b> inside <code>style</code> attribute
            </li>
            <li>
              <b>Internal CSS:</b> inside <code>&lt;style&gt;</code> tag
            </li>
            <li>
              <b>External CSS:</b> separate .css file (recommended)
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
