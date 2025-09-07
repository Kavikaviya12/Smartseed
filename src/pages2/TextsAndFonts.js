import React from "react";
import { Link } from "react-router-dom";
import "./TextsAndFonts.css";

export default function TextsAndFonts() {
  return (
    <div className="texts-page">
      <Link to="/css" className="texts-btn">⬅ Back</Link>

      <h1>Texts and Fonts in CSS</h1>

      {/* Font Families */}
      <div className="texts-box">
        <h2>Font Families</h2>
        <p>
          CSS allows you to apply different <code>font-family</code> values.
          Fonts are usually grouped into categories: <b>Serif</b>, <b>Sans-serif</b>, and <b>Monospace</b>.
        </p>
        <pre>{`p { font-family: 'Segoe UI', Arial, sans-serif; }`}</pre>
      </div>

      {/* Font Sizes */}
      <div className="texts-box">
        <h2>Font Sizes</h2>
        <p>
          You can set sizes in <code>px</code>, <code>em</code>, <code>rem</code>, 
          or percentages.
        </p>
        <pre>{`h1 { font-size: 2.5rem; } 
p { font-size: 16px; }`}</pre>
      </div>

      {/* Font Styles */}
      <div className="texts-box">
        <h2>Font Styles</h2>
        <p>
          Use <code>font-weight</code>, <code>font-style</code>, and <code>text-decoration</code> 
          to style your text.
        </p>
        <pre>{`p { 
  font-style: italic; 
  font-weight: bold; 
  text-decoration: underline; 
}`}</pre>
      </div>

      {/* Text Alignment */}
      <div className="texts-box">
        <h2>Text Alignment</h2>
        <p>
          Align text with the <code>text-align</code> property.
        </p>
        <pre>{`h1 { text-align: center; }
p { text-align: justify; }`}</pre>
      </div>

      {/* Text Transform */}
      <div className="texts-box">
        <h2>Text Transform</h2>
        <p>
          You can control capitalization using <code>text-transform</code>.
        </p>
        <pre>{`p.upper { text-transform: uppercase; }
p.lower { text-transform: lowercase; }
p.cap { text-transform: capitalize; }`}</pre>
      </div>

      {/* Spacing */}
      <div className="texts-box">
        <h2>Letter & Word Spacing</h2>
        <p>
          Adjust spaces between letters and words with <code>letter-spacing</code> 
          and <code>word-spacing</code>.
        </p>
        <pre>{`p { 
  letter-spacing: 2px; 
  word-spacing: 8px; 
}`}</pre>
      </div>

      {/* Line Height */}
      <div className="texts-box">
        <h2>Line Height</h2>
        <p>
          Control vertical spacing between lines using <code>line-height</code>.
        </p>
        <pre>{`p { line-height: 1.8; }`}</pre>
      </div>

      {/* Text Shadow */}
      <div className="texts-box">
        <h2>Text Shadow</h2>
        <p>
          Add shadow to text with <code>text-shadow</code>.
        </p>
        <pre>{`h1 { text-shadow: 2px 2px 5px gray; }`}</pre>
      </div>

      {/* Live Demo */}
      <div className="texts-box demo-texts">
        <h2>Live Demo</h2>
        <p className="font-serif">This is a Serif font</p>
        <p className="font-sans">This is a Sans-serif font</p>
        <p className="font-mono">This is a Monospace font</p>
        <p className="fancy-text">This is a fancy styled text ✨</p>
        <p className="upper">this is uppercase</p>
        <p className="lower">THIS IS LOWERCASE</p>
        <p className="cap">this is capitalized text</p>
        <p className="shadow-text">This has a text shadow</p>
      </div>
    </div>
  );
}