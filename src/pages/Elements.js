import React from "react";
import { Link } from "react-router-dom";
import "./Elements.css";

export default function Elements() {
  return (
    <div className="elements-page">
      {/* Back button */}
      <Link to="/html" className="elements-btn">
        ⬅ Back to Home
      </Link>

      <h1>HTML Elements</h1>

      <div className="elements-grid">
        <div className="elements-box">
          <p>
            <b>HTML Elements</b> are the building blocks of a webpage. Every
            element usually consists of a <i>start tag</i>, <i>content</i>, and
            an <i>end tag</i>.
          </p>

          <h2>Basic Structure of an Element</h2>
          <pre>
{`<tagname>Content goes here</tagname>`}
          </pre>

          <h2>Examples of Common Elements</h2>
          <ul>
            <li>
              <b>Heading:</b> <code>&lt;h1&gt;Hello&lt;/h1&gt;</code>
            </li>
            <li>
              <b>Paragraph:</b> <code>&lt;p&gt;This is a paragraph&lt;/p&gt;</code>
            </li>
            <li>
              <b>Image:</b> <code>&lt;img src="image.jpg" alt="desc" /&gt;</code>
            </li>
            <li>
              <b>Link:</b> <code>&lt;a href="https://google.com"&gt;Google&lt;/a&gt;</code>
            </li>
            <li>
              <b>List:</b> <code>&lt;ul&gt;&lt;li&gt;Item&lt;/li&gt;&lt;/ul&gt;</code>
            </li>
          </ul>

          <h3>Nested Elements Example:</h3>
          <pre>
{`<div>
  <h1>My Website</h1>
  <p>Welcome to my site!</p>
</div>`}
          </pre>
        </div>
      </div>
    </div>
  );
}
