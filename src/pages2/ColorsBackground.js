import React from "react";
import { Link } from "react-router-dom";
import "./ColorsBackground.css"; // reuse same CSS styles

export default function ColorsBackground() {
  return (
    <div className="intro-page">
      <Link to="/css" className="intro-btn">⬅ Back</Link>
      <h1>CSS Colors & Backgrounds</h1>

      {/* Colors Section */}
      <div className="intro-box">
        <h2>🎨 CSS Colors</h2>
        <p>
          CSS provides different ways to define colors for text, borders, and backgrounds:
        </p>
        <ul>
          <li><strong>Named Colors:</strong> e.g., <code>red</code>, <code>blue</code>, <code>green</code>, etc.</li>
          <li><strong>Hexadecimal Colors:</strong> e.g., <code>#ff0000</code> (red), <code>#00ff00</code> (green).</li>
          <li><strong>RGB:</strong> e.g., <code>rgb(255, 0, 0)</code> (red).</li>
          <li><strong>RGBA:</strong> Like RGB but with transparency. e.g., <code>rgba(255, 0, 0, 0.5)</code>.</li>
          <li><strong>HSL:</strong> Hue, Saturation, Lightness. e.g., <code>hsl(0, 100%, 50%)</code>.</li>
          <li><strong>HSLA:</strong> HSL with transparency. e.g., <code>hsla(120, 100%, 50%, 0.3)</code>.</li>
        </ul>

        <pre>
{`/* Examples */
h1 {
  color: red;
}

p {
  color: #00ff00;
}

span {
  color: rgb(0, 0, 255);
}

div {
  color: rgba(255, 165, 0, 0.7); /* orange with transparency */
}`}
        </pre>
      </div>

      {/* Backgrounds Section */}
      <div className="intro-box">
        <h2>🌅 CSS Backgrounds</h2>
        <p>
          Backgrounds are used to decorate the area behind elements.  
          CSS provides powerful properties to customize them:
        </p>
        <ul>
          <li><strong>background-color:</strong> Sets a solid background color.</li>
          <li><strong>background-image:</strong> Sets an image as background.</li>
          <li><strong>background-repeat:</strong> Controls if the image repeats (<code>repeat</code>, <code>no-repeat</code>, <code>repeat-x</code>, <code>repeat-y</code>).</li>
          <li><strong>background-size:</strong> Defines how an image fits (<code>auto</code>, <code>cover</code>, <code>contain</code>).</li>
          <li><strong>background-position:</strong> Sets the position of the image (<code>center</code>, <code>top</code>, <code>bottom</code>, etc.).</li>
          <li><strong>background-attachment:</strong> Defines if background scrolls with the page or stays fixed (<code>scroll</code>, <code>fixed</code>).</li>
          <li><strong>Multiple backgrounds:</strong> You can layer multiple images separated by commas.</li>
        </ul>

        <pre>
{`/* Examples */
body {
  background-color: lightblue;
}

div {
  background-image: url("background.jpg");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

section {
  background: linear-gradient(to right, red, yellow);
}

main {
  background: url("stars.png") repeat, linear-gradient(#000, #333);
}`}
        </pre>
      </div>

      {/* Tips Section */}
      <div className="intro-box">
        <h2>💡 Tips</h2>
        <ul>
          <li>Use <code>rgba</code> or <code>hsla</code> for transparent effects.</li>
          <li>Gradients (linear/radial) can replace heavy background images.</li>
          <li>For full-page effects, set <code>background-size: cover</code> and <code>height: 100vh</code>.</li>
          <li>Combine multiple backgrounds for creative designs (patterns + gradients).</li>
        </ul>
      </div>
    </div>
  );
}
