import React from "react";
import { Link } from "react-router-dom";
import "./introduction.css";

export default function Introduction() {
  return (
    <div className="intro-page">
      {/* Back button top left */}
      <Link to="/html" className="intro-btn">
        ⬅ Back to Home
      </Link>

      <h1>Introduction</h1>

      <div className="intro-grid">
        <div className="intro-box">
          <p>
            <b>HTML</b> (HyperText Markup Language) is the standard markup
            language used to create and structure web pages. It forms the
            backbone of nearly all websites, defining how content is organized
            and displayed in a web browser.
          </p>

          <h2>Key Aspects of HTML:</h2>
          <ul>
            <li>
              <b>Markup Language:</b> HTML is not a programming language; it
              uses <i>markup</i> (elements & tags) to define structure.
            </li>
            <li>
              <b>Structure of Web Pages:</b> Defines headings, paragraphs,
              images, links, lists, tables, etc.
            </li>
            <li>
              <b>Foundation of the Web:</b> Works with CSS (styling) and
              JavaScript (interactivity).
            </li>
            <li>
              <b>Browser Interpretation:</b> Browsers read HTML tags and render
              the page visually.
            </li>
            <li>
              <b>Hypertext:</b> HTML provides <code>{`<a>`}</code> tag for
              hyperlinks to connect different pages.
            </li>
          </ul>

          <h3>Example Code:</h3>
          <pre>
{`<h1>This is a heading</h1>
<p>This is a paragraph of text.</p>`}
          </pre>
        </div>
      </div>
    </div>
  );
}
