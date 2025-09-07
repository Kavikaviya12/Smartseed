import React from "react";
import { Link } from "react-router-dom";
import "./AnimationsAndTransitions.css";

export default function AnimationsAndTransitions() {
  return (
    <div className="anim-page">
      <Link to="/css" className="anim-btn">⬅ Back</Link>

      <h1>Animations & Transitions in CSS</h1>

      {/* Transitions Section */}
      <div className="anim-box">
        <h2>CSS Transitions</h2>
        <p>
          Transitions allow smooth changes of CSS property values over a period of time. 
          You can transition properties like <code>color</code>, <code>background</code>, <code>width</code>, 
          <code>height</code>, <code>transform</code>, etc.
        </p>
        <pre>{`div {
  width: 100px;
  height: 100px;
  background-color: blue;
  transition: all 0.5s ease-in-out;
}
div:hover {
  background-color: red;
  transform: scale(1.2);
}`}</pre>
        <div className="demo-transition">Hover me!</div>
      </div>

      {/* Keyframe Animations Section */}
      <div className="anim-box">
        <h2>Keyframe Animations</h2>
        <p>
          Keyframes define a sequence of styles at specific points of an animation.
          Animations can loop, reverse, and run infinitely.  
          You can control <code>duration</code>, <code>delay</code>, <code>iteration-count</code>, and <code>timing-function</code>.
        </p>
        <pre>{`@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}
div {
  animation: bounce 1s infinite;
}`}</pre>
        <div className="demo-animation">I'm bouncing!</div>
      </div>

      {/* Hover Effects */}
      <div className="anim-box">
        <h2>Hover Effects</h2>
        <p>
          Combining <code>hover</code> selectors with transitions makes your UI interactive.
          You can animate shadows, rotation, scaling, and colors.
        </p>
        <div className="demo-hover">Hover over me!</div>
      </div>

      {/* Fade In Animation */}
      <div className="anim-box">
        <h2>Fade In</h2>
        <p>
          Keyframes can also be used for smooth entry of elements.  
          Useful for content that loads dynamically or appears on scroll.
        </p>
        <div className="demo-fade">Hello, I fade in!</div>
      </div>

      {/* Slide & Move Animation */}
      <div className="anim-box">
        <h2>Slide & Move</h2>
        <p>
          Create movement effects using <code>translate</code> and keyframes.
          This is perfect for sliders, notifications, or attention-grabbing elements.
        </p>
        <pre>{`@keyframes slideRight {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(0); }
}
div {
  animation: slideRight 1s ease-out forwards;
}`}</pre>
        <div className="demo-slide">Sliding In!</div>
      </div>

      {/* Combined Effects */}
      <div className="anim-box">
        <h2>Combined Effects</h2>
        <p>
          You can combine multiple properties in transitions and animations to create rich effects:
        </p>
        <pre>{`div {
  width: 100px;
  height: 100px;
  background: purple;
  transition: transform 0.3s, background 0.3s, box-shadow 0.3s;
}
div:hover {
  transform: rotate(15deg) scale(1.1);
  background: pink;
  box-shadow: 0 10px 20px rgba(0,0,0,0.4);
}`}</pre>
        <div className="demo-combined">Hover me!</div>
      </div>
    </div>
  );
}
