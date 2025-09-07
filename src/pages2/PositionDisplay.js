import React from "react";
import { Link } from "react-router-dom";
import "./PositionDisplay.css";

export default function PositionDisplay() {
  return (
    <div className="position-page">
      {/* Back Button */}
      <Link to="/css" className="position-btn">⬅ Back</Link>

      <h1>CSS Positioning & Display</h1>

      {/* Introduction */}
      <div className="position-box">
        <h2>Position Property</h2>
        <p>
          The <code>position</code> property specifies how an element is positioned in the document.
        </p>
        <pre>{`element {
  position: static | relative | absolute | fixed | sticky;
}`}</pre>
      </div>

      {/* Static Position */}
      <div className="position-box">
        <h2>Static Position</h2>
        <p>
          Default value. Elements are positioned according to the normal flow of the page.
        </p>
        <pre>{`div {
  position: static;
}`}</pre>
      </div>

      {/* Relative Position */}
      <div className="position-box">
        <h2>Relative Position</h2>
        <p>
          The element is positioned relative to its normal position.
        </p>
        <pre>{`div {
  position: relative;
  top: 20px; /* moves down */
  left: 10px; /* moves right */
}`}</pre>
      </div>

      {/* Absolute Position */}
      <div className="position-box">
        <h2>Absolute Position</h2>
        <p>
          The element is positioned relative to the nearest positioned ancestor.
        </p>
        <pre>{`div {
  position: absolute;
  top: 50px;
  left: 100px;
}`}</pre>
      </div>

      {/* Fixed Position */}
      <div className="position-box">
        <h2>Fixed Position</h2>
        <p>
          The element is fixed relative to the viewport and does not move on scroll.
        </p>
        <pre>{`div {
  position: fixed;
  top: 0;
  right: 0;
}`}</pre>
      </div>

      {/* Sticky Position */}
      <div className="position-box">
        <h2>Sticky Position</h2>
        <p>
          The element toggles between relative and fixed depending on scroll position.
        </p>
        <pre>{`div {
  position: sticky;
  top: 0;
}`}</pre>
      </div>

      {/* Display Property */}
      <div className="position-box">
        <h2>Display Property</h2>
        <p>
          Controls how an element is displayed on the page.
        </p>
        <pre>{`div {
  display: block | inline | inline-block | flex | grid | none;
}`}</pre>
      </div>

      {/* Examples */}
      <div className="position-box">
        <h2>Examples</h2>
        <p>Block, Inline, and Inline-Block:</p>
        <pre>{`div.block { display: block; }
span.inline { display: inline; }
div.inline-block { display: inline-block; }`}</pre>

        <p>Flex and Grid:</p>
        <pre>{`div.flex-container { display: flex; }
div.grid-container { display: grid; }`}</pre>
      </div>

      {/* Live Demo */}
      <div className="position-box demo-position">
        <h2>Live Demo</h2>
        <div className="demo-display">
          <div className="demo-block">Block</div>
          <div className="demo-inline">Inline</div>
          <div className="demo-inline-block">Inline-Block</div>
        </div>
        <p>Demo of display types</p>
      </div>
    </div>
  );
}
