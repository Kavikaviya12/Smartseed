import React from "react";
import { Link } from "react-router-dom";
import "./GridLayout.css";

export default function GridLayout() {
  return (
    <div className="gridlayout-page">
      {/* Back button */}
      <Link to="/css" className="gridlayout-btn">⬅ Back</Link>

      <h1>CSS Grid Layout</h1>

      {/* Introduction */}
      <div className="gridlayout-box">
        <h2>What is Grid Layout?</h2>
        <p>
          CSS Grid Layout is a two-dimensional layout system. 
          It allows you to create both rows and columns, unlike Flexbox 
          which is one-dimensional.
        </p>
        <pre>{`container {
  display: grid;
}`}</pre>
      </div>

      {/* Defining Rows and Columns */}
      <div className="gridlayout-box">
        <h2>Defining Rows and Columns</h2>
        <p>
          You can define rows and columns using <code>grid-template-rows</code> 
          and <code>grid-template-columns</code>.
        </p>
        <pre>{`container {
  display: grid;
  grid-template-columns: 100px 200px auto;
  grid-template-rows: 150px 150px;
}`}</pre>
      </div>

      {/* Gap */}
      <div className="gridlayout-box">
        <h2>Grid Gap</h2>
        <p>
          <code>gap</code> sets spacing between rows and columns.
        </p>
        <pre>{`container {
  gap: 20px; /* shorthand for row-gap and column-gap */
}`}</pre>
      </div>

      {/* Spanning Items */}
      <div className="gridlayout-box">
        <h2>Placing and Spanning Items</h2>
        <p>
          Grid items can span multiple rows or columns.
        </p>
        <pre>{`item {
  grid-column: 1 / 3; /* spans across 2 columns */
  grid-row: 1 / 3;    /* spans across 2 rows */
}`}</pre>
      </div>

      {/* Auto-fit & Auto-fill */}
      <div className="gridlayout-box">
        <h2>Auto-fit and Auto-fill</h2>
        <p>
          Automatically adjust columns to fill space.
        </p>
        <pre>{`container {
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
}`}</pre>
      </div>

      {/* Fractional Units */}
      <div className="gridlayout-box">
        <h2>Fractional Units (fr)</h2>
        <p>
          <code>fr</code> unit distributes space proportionally.
        </p>
        <pre>{`container {
  grid-template-columns: 1fr 2fr 1fr;
}`}</pre>
      </div>

      {/* Align Items */}
      <div className="gridlayout-box">
        <h2>Alignment in Grid</h2>
        <p>
          Align items horizontally and vertically inside the grid container.
        </p>
        <pre>{`container {
  justify-items: start | center | end | stretch;
  align-items: start | center | end | stretch;
}`}</pre>
      </div>

      {/* Grid Areas */}
      <div className="gridlayout-box">
        <h2>Grid Template Areas</h2>
        <p>
          You can assign names to grid cells and place items by area.
        </p>
        <pre>{`container {
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }
`}</pre>
      </div>

      {/* Live Demo */}
      <div className="gridlayout-box demo-gridlayout">
        <h2>Live Demo</h2>
        <div className="demo-grid">
          <div className="demo-item">1</div>
          <div className="demo-item">2</div>
          <div className="demo-item">3</div>
          <div className="demo-item">4</div>
          <div className="demo-item">5</div>
          <div className="demo-item">6</div>
        </div>
        <p>Simple 3x2 grid demo</p>
      </div>
    </div>
  );
}
