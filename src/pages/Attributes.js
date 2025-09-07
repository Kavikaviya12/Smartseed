import React from "react";
import { Link } from "react-router-dom";
import "./Attributes.css";

export default function Attributes() {
  return (
    <div className="attributes-page">
      {/* Back button */}
      <Link to="/html" className="attributes-btn">
        ⬅ Back to Home
      </Link>

      <h1>HTML Attributes</h1>

      <div className="attributes-grid">
        <div className="attributes-box">
          <p>
            <b>HTML Attributes</b> provide additional information about elements.
            They are always included in the <i>start tag</i> and usually come in
            name/value pairs like: <code>name="value"</code>.
          </p>

          <h2>Commonly Used Attributes</h2>
          <ul>
            <li>
              <b>href:</b> Specifies the URL of a link.  
              Example: <code>&lt;a href="https://google.com"&gt;Google&lt;/a&gt;</code>
            </li>
            <li>
              <b>src:</b> Specifies the path of an image.  
              Example: <code>&lt;img src="photo.jpg" /&gt;</code>
            </li>
            <li>
              <b>alt:</b> Provides alternate text for an image.  
              Example: <code>&lt;img src="photo.jpg" alt="My Photo" /&gt;</code>
            </li>
            <li>
              <b>id:</b> Defines a unique identifier for an element.  
              Example: <code>&lt;p id="para1"&gt;Hello&lt;/p&gt;</code>
            </li>
            <li>
              <b>class:</b> Defines one or more class names (for CSS).  
              Example: <code>&lt;div class="container"&gt;&lt;/div&gt;</code>
            </li>
            <li>
              <b>style:</b> Adds inline CSS.  
              Example: <code>&lt;p style="color:red;"&gt;Red Text&lt;/p&gt;</code>
            </li>
            <li>
              <b>title:</b> Provides extra info (tooltip).  
              Example: <code>&lt;abbr title="HyperText Markup Language"&gt;HTML&lt;/abbr&gt;</code>
            </li>
          </ul>

          <h3>Example Code:</h3>
          <pre>
{`<a href="https://www.google.com" target="_blank">Visit Google</a>

<img src="flower.jpg" alt="A beautiful flower" width="200" />

<p id="intro" class="highlight" style="font-size:18px;">
  Welcome to HTML Attributes!
</p>`}
          </pre>
        </div>
      </div>
    </div>
  );
}
