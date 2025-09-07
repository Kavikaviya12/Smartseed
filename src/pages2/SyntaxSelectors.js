import React from "react";
import { Link } from "react-router-dom";
import "./SyntaxSelectors.css"; // reuse same CSS

export default function SyntaxSelectors() {
  return (
    <div className="intro-page">
      <Link to="/css" className="intro-btn">⬅ Back</Link>
      <h1>CSS Syntax & Selectors</h1>

      {/* Syntax */}
      <div className="intro-box">
        <h2>CSS Syntax</h2>
        <p>
          Every CSS rule consists of a <strong>selector</strong> and a{" "}
          <strong>declaration block</strong>.  
          The declaration block contains one or more <strong>property–value</strong> pairs.
        </p>

        <pre>
{`selector {
  property: value;
}`}
        </pre>

        <p><strong>Example:</strong></p>
        <pre>
{`p {
  color: red;
  font-size: 16px;
  line-height: 1.5;
}`}
        </pre>

        <ul>
          <li><code>p</code> → This is the <strong>selector</strong>.</li>
          <li><code>color</code>, <code>font-size</code>, <code>line-height</code> → These are <strong>properties</strong>.</li>
          <li><code>red</code>, <code>16px</code>, <code>1.5</code> → These are <strong>values</strong>.</li>
        </ul>
      </div>

      {/* Selectors */}
      <div className="intro-box">
        <h2>Basic Selectors</h2>
        <p>
          CSS provides many different selectors that help you target specific elements.
        </p>
        <ul>
          <li><code>p</code> → Type selector (all &lt;p&gt; elements)</li>
          <li><code>#header</code> → ID selector (only element with id="header")</li>
          <li><code>.button</code> → Class selector (all elements with class="button")</li>
          <li><code>*</code> → Universal selector (all elements)</li>
          <li><code>h1, h2</code> → Grouping selector (both h1 and h2)</li>
        </ul>

        <pre>
{`/* Example */
#header {
  background-color: blue;
}

.button {
  padding: 10px;
  color: white;
}

* {
  margin: 0;
  padding: 0;
}`}
        </pre>
      </div>

      {/* Combinators */}
      <div className="intro-box">
        <h2>Combinator Selectors</h2>
        <p>
          Combinators are used to select elements based on their relationship with other elements.
        </p>
        <ul>
          <li><code>div p</code> → Descendant selector (all &lt;p&gt; inside &lt;div&gt;)</li>
          <li><code>div &gt; p</code> → Child selector (direct children only)</li>
          <li><code>div + p</code> → Adjacent sibling selector (first &lt;p&gt; immediately after &lt;div&gt;)</li>
          <li><code>div ~ p</code> → General sibling selector (all &lt;p&gt; siblings after &lt;div&gt;)</li>
        </ul>

        <pre>
{`/* Example */
div p {
  color: green; /* all p inside div */
}

div > p {
  font-weight: bold; /* only direct children */
}

h1 + p {
  color: red; /* p immediately after h1 */
}`}
        </pre>
      </div>

      {/* Pseudo Classes */}
      <div className="intro-box">
        <h2>Pseudo-classes</h2>
        <p>
          Pseudo-classes define a special state of an element.
        </p>
        <ul>
          <li><code>a:hover</code> → Style link on hover</li>
          <li><code>input:focus</code> → Style input when focused</li>
          <li><code>:first-child</code> → Selects first child element</li>
          <li><code>:last-child</code> → Selects last child element</li>
          <li><code>:nth-child(2)</code> → Selects 2nd child</li>
          <li><code>:not(.active)</code> → Selects elements that are not active</li>
        </ul>

        <pre>
{`/* Example */
a:hover {
  text-decoration: underline;
}

ul li:first-child {
  color: blue;
}

p:nth-child(2) {
  font-style: italic;
}`}
        </pre>
      </div>

      {/* Pseudo Elements */}
      <div className="intro-box">
        <h2>Pseudo-elements</h2>
        <p>
          Pseudo-elements let you style specific parts of an element.
        </p>
        <ul>
          <li><code>::before</code> → Insert content before element</li>
          <li><code>::after</code> → Insert content after element</li>
          <li><code>::first-line</code> → Style first line of text</li>
          <li><code>::first-letter</code> → Style first letter</li>
          <li><code>::selection</code> → Style text selection</li>
        </ul>

        <pre>
{`/* Example */
p::first-letter {
  font-size: 2rem;
  color: red;
}

p::selection {
  background: yellow;
  color: black;
}`}
        </pre>
      </div>

      {/* Attribute Selectors */}
      <div className="intro-box">
        <h2>Attribute Selectors</h2>
        <p>
          Attribute selectors target elements based on attributes or values.
        </p>
        <ul>
          <li><code>[type]</code> → Elements with "type" attribute</li>
          <li><code>input[type="text"]</code> → Input with type="text"</li>
          <li><code>a[target="_blank"]</code> → Links that open in new tab</li>
          <li><code>[title~="flower"]</code> → Elements with title containing the word "flower"</li>
          <li><code>[class^="btn-"]</code> → Class starts with "btn-"</li>
          <li><code>[class$="-error"]</code> → Class ends with "-error"</li>
          <li><code>[class*="box"]</code> → Class contains "box"</li>
        </ul>

        <pre>
{`/* Example */
input[type="password"] {
  border: 2px solid red;
}

a[target="_blank"] {
  color: orange;
}`}
        </pre>
      </div>
    </div>
  );
}
