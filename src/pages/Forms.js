import React from "react";
import { Link } from "react-router-dom";
import "./Forms.css";

export default function Forms() {
  return (
    <div className="forms-page">
      {/* Back button */}
      <Link to="/html" className="forms-btn">
        ⬅ Back to Home
      </Link>

      <h1>HTML Forms</h1>

      <div className="forms-grid">
        <div className="forms-box">
          <p>
            <b>HTML Forms</b> are used to collect user input. Form elements like
            text boxes, checkboxes, radio buttons, and buttons allow users to
            submit data to a server for processing.
          </p>

          <h2>Basic Structure of a Form</h2>
          <pre>
{`<form action="/submit" method="post">
  <label for="name">Name:</label>
  <input type="text" id="name" name="username" />
  <input type="submit" value="Submit" />
</form>`}
          </pre>

          <h2>Important Form Attributes</h2>
          <ul>
            <li><b>action:</b> The URL where the form data is sent.</li>
            <li><b>method:</b> HTTP method used (GET / POST).</li>
            <li><b>name:</b> Identifies the form.</li>
            <li><b>autocomplete:</b> Enables/Disables autofill.</li>
            <li><b>novalidate:</b> Prevents form validation.</li>
          </ul>

          <h2>Form Elements</h2>
          <ul>
            <li><b>&lt;input&gt;:</b> Different types of input fields (text, email, password, number, etc.)</li>
            <li><b>&lt;label&gt;:</b> Defines a label for input fields.</li>
            <li><b>&lt;textarea&gt;:</b> For multi-line text input.</li>
            <li><b>&lt;select&gt; &lt;option&gt;:</b> Drop-down lists.</li>
            <li><b>&lt;button&gt;:</b> Clickable button (submit/reset/custom).</li>
            <li><b>&lt;fieldset&gt; &lt;legend&gt;:</b> Grouping form elements.</li>
          </ul>

          <h3>Example: Different Input Types</h3>
          <pre>
{`<form>
  <label for="username">Username:</label>
  <input type="text" id="username" name="username" required />

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required />

  <label for="password">Password:</label>
  <input type="password" id="password" name="password" minlength="6" />

  <label for="dob">Date of Birth:</label>
  <input type="date" id="dob" name="dob" />

  <label>Gender:</label>
  <input type="radio" name="gender" value="male" /> Male
  <input type="radio" name="gender" value="female" /> Female

  <label for="skills">Skills:</label>
  <input type="checkbox" name="skills" value="html" /> HTML
  <input type="checkbox" name="skills" value="css" /> CSS
  <input type="checkbox" name="skills" value="js" /> JavaScript

  <label for="country">Country:</label>
  <select id="country" name="country">
    <option value="india">India</option>
    <option value="usa">USA</option>
    <option value="uk">UK</option>
  </select>

  <label for="bio">Bio:</label>
  <textarea id="bio" name="bio" rows="4"></textarea>

  <button type="submit">Submit</button>
</form>`}
          </pre>

          <h2>Validation Attributes</h2>
          <ul>
            <li><b>required</b> → Field must be filled.</li>
            <li><b>min / max</b> → Restrict numeric values.</li>
            <li><b>maxlength / minlength</b> → Restrict input length.</li>
            <li><b>pattern</b> → Regex-based validation.</li>
            <li><b>step</b> → Numeric step intervals (e.g. step="2").</li>
          </ul>

          <h3>Example: Form with Validation</h3>
          <pre>
{`<form>
  <label for="phone">Phone Number:</label>
  <input type="tel" id="phone" name="phone" 
         pattern="[0-9]{10}" required />

  <label for="age">Age:</label>
  <input type="number" id="age" name="age" min="18" max="60" />

  <input type="submit" value="Register" />
</form>`}
          </pre>

          <h2>Advanced Elements</h2>
          <ul>
            <li><b>datalist</b> → Provides autocomplete options.</li>
            <li><b>input type="color"</b> → Color picker.</li>
            <li><b>input type="range"</b> → Slider control.</li>
            <li><b>input type="file"</b> → Upload files.</li>
          </ul>

          <h3>Example: Advanced Inputs</h3>
          <pre>
{`<form>
  <label for="favColor">Choose a color:</label>
  <input type="color" id="favColor" name="favColor" />

  <label for="volume">Volume:</label>
  <input type="range" id="volume" name="volume" min="0" max="100" />

  <label for="resume">Upload Resume:</label>
  <input type="file" id="resume" name="resume" />

  <label for="browser">Preferred Browser:</label>
  <input list="browsers" name="browser" />
  <datalist id="browsers">
    <option value="Chrome" />
    <option value="Firefox" />
    <option value="Edge" />
    <option value="Safari" />
  </datalist>
</form>`}
          </pre>
        </div>
      </div>
    </div>
  );
}
