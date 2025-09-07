import React from "react";
import { Link } from "react-router-dom";
import "./Flexbox.css";

export default function Flexbox() {
  return (
    <div className="flexbox-page">
      {/* Back button */}
      <Link to="/css" className="flexbox-btn">⬅ Back</Link>

      <h1>Flexbox in CSS</h1>

      {/* Introduction */}
      <div className="flexbox-box">
        <h2>What is Flexbox?</h2>
        <p>
          Flexbox (Flexible Box Layout) is a one-dimensional layout system in CSS. 
          It helps align and distribute space among items in a container, 
          either horizontally or vertically.
        </p>
        <pre>{`container {
  display: flex;   /* or inline-flex */
}`}</pre>
      </div>

      {/* Main Axis vs Cross Axis */}
      <div className="flexbox-box">
        <h2>Main Axis vs Cross Axis</h2>
        <p>
          - <b>Main Axis</b>: defined by <code>flex-direction</code> (row or column). <br />
          - <b>Cross Axis</b>: perpendicular to the main axis.  
        </p>
        <pre>{`container {
  flex-direction: row; /* main axis = horizontal */
  /* cross axis = vertical */
}`}</pre>
      </div>

      {/* Flex Direction */}
      <div className="flexbox-box">
        <h2>Flex Direction</h2>
        <p>
          Controls the direction of items inside the flex container.
        </p>
        <pre>{`container {
  flex-direction: row;        /* default: left to right */
  flex-direction: row-reverse;/* right to left */
  flex-direction: column;     /* top to bottom */
  flex-direction: column-reverse; /* bottom to top */
}`}</pre>
      </div>

      {/* Justify Content */}
      <div className="flexbox-box">
        <h2>Justify Content (Main Axis)</h2>
        <p>
          Controls alignment of items along the main axis.
        </p>
        <pre>{`container {
  justify-content: flex-start;  /* default */
  justify-content: center;
  justify-content: flex-end;
  justify-content: space-between;
  justify-content: space-around;
  justify-content: space-evenly;
}`}</pre>
      </div>

      {/* Align Items */}
      <div className="flexbox-box">
        <h2>Align Items (Cross Axis)</h2>
        <p>
          Controls alignment of items along the cross axis.
        </p>
        <pre>{`container {
  align-items: stretch;   /* default */
  align-items: flex-start;
  align-items: center;
  align-items: flex-end;
  align-items: baseline;
}`}</pre>
      </div>

      {/* Align Content */}
      <div className="flexbox-box">
        <h2>Align Content (for multiple rows)</h2>
        <p>
          Works when items wrap into multiple rows.
        </p>
        <pre>{`container {
  flex-wrap: wrap;
  align-content: flex-start;
  align-content: center;
  align-content: space-between;
  align-content: space-around;
  align-content: stretch;
}`}</pre>
      </div>

      {/* Flex Wrap */}
      <div className="flexbox-box">
        <h2>Flex Wrap</h2>
        <p>
          Defines whether items should stay on one line or wrap to multiple lines.
        </p>
        <pre>{`container {
  flex-wrap: nowrap;  /* default */
  flex-wrap: wrap;
  flex-wrap: wrap-reverse;
}`}</pre>
      </div>

      {/* Flex Grow, Shrink, Basis */}
      <div className="flexbox-box">
        <h2>Flex Grow, Shrink, Basis</h2>
        <p>
          Defines how items expand or shrink to fill space.
        </p>
        <pre>{`item {
  flex-grow: 1;   /* ability to grow */
  flex-shrink: 1; /* ability to shrink */
  flex-basis: 200px; /* initial size */
}

/* shorthand */
item { flex: 1 1 200px; }
`}</pre>
      </div>

      {/* Order */}
      <div className="flexbox-box">
        <h2>Order</h2>
        <p>
          Controls the order of items inside the container.
        </p>
        <pre>{`item {
  order: 2; /* default is 0 */
}`}</pre>
      </div>

      {/* Live Demo */}
      <div className="flexbox-box demo-flexbox">
        <h2>Live Demo</h2>
        <div className="demo-container">
          <div className="demo-item">1</div>
          <div className="demo-item">2</div>
          <div className="demo-item">3</div>
        </div>
        <p>Default flexbox layout with 3 items</p>
      </div>
    </div>
  );
}
