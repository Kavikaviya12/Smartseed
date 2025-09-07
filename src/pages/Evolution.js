import React from "react";
import { Link } from "react-router-dom";
import "./Evolution.css";

export default function Evolution() {
  return (
    <div className="evolution-page">
      {/* Back button */}
      <Link to="/html" className="evolution-btn">
        ⬅ Back to Home
      </Link>

      <h1>Evolution of HTML</h1>

      <div className="evolution-grid">
        <div className="evolution-box">
          <p>
            The evolution of <b>HTML</b> has been a journey from a simple
            document-structuring tool to the powerful web development backbone
            we use today.
          </p>

          <h2>Timeline of HTML Versions:</h2>
          <ul>
            <li>
              <b>HTML 1.0 (1991):</b> The very first version by Tim Berners-Lee,
              used for basic text and hyperlinks.
            </li>
            <li>
              <b>HTML 2.0 (1995):</b> Standardized version, introduced forms and
              basic tables.
            </li>
            <li>
              <b>HTML 3.2 (1997):</b> Added support for scripting, tables,
              styles, and more advanced features.
            </li>
            <li>
              <b>HTML 4.01 (1999):</b> Widely adopted, introduced CSS support
              and better structure.
            </li>
            <li>
              <b>XHTML (2000s):</b> Stricter XML-based version of HTML 4.
            </li>
            <li>
              <b>HTML5 (2014 - Present):</b> Modern standard, supports video,
              audio, canvas, semantic tags, and APIs.
            </li>
          </ul>

          <h3>Example of Old vs New:</h3>
          <pre>
{`<!-- Old HTML 3.2 -->
<center><b>Hello World</b></center>

<!-- Modern HTML5 -->
<h1>Hello World</h1>`}
          </pre>
        </div>
      </div>
    </div>
  );
}
