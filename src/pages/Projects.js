import React from "react";
import { Link } from "react-router-dom";
import "./Projects.css";

export default function Projects() {
  return (
    <div className="projects-page">
      {/* Back button */}
      <Link to="/html" className="projects-btn">
        ⬅ Back to Home
      </Link>

      <h1>HTML Projects</h1>

      <div className="projects-grid">
        <div className="projects-box">
          <p>
            Learning <b>HTML Projects</b> helps you practice and apply HTML tags
            in real-world scenarios. Here are some beginner-friendly project
            ideas with examples.
          </p>

          {/* Project 1 */}
          <h2>1. Personal Portfolio</h2>
          <p>
            Create a simple portfolio page that shows your photo, introduction,
            skills, and contact details.
          </p>
          <pre>
{`<h1>My Portfolio</h1>
<img src="me.jpg" alt="My Photo" width="200" />
<p>Hello! I'm a web developer learning HTML.</p>
<a href="mailto:me@example.com">Contact Me</a>`}
          </pre>

          {/* Project 2 */}
          <h2>2. Calculator (UI only)</h2>
          <p>
            Build a simple calculator layout using <code>&lt;table&gt;</code>{" "}
            or <code>&lt;div&gt;</code>.
          </p>
          <pre>
{`<table border="1">
  <tr><td colspan="4">0</td></tr>
  <tr><td>7</td><td>8</td><td>9</td><td>/</td></tr>
  <tr><td>4</td><td>5</td><td>6</td><td>*</td></tr>
  <tr><td>1</td><td>2</td><td>3</td><td>-</td></tr>
  <tr><td>0</td><td>.</td><td>=</td><td>+</td></tr>
</table>`}
          </pre>

          {/* Project 3 */}
          <h2>3. Online Quiz</h2>
          <p>
            Make a quiz form using radio buttons and submit button to check
            answers.
          </p>
          <pre>
{`<form>
  <p>Q1. HTML stands for?</p>
  <input type="radio" name="q1" /> Hyper Text Markup Language <br/>
  <input type="radio" name="q1" /> High Tech Multi Language <br/>

  <p>Q2. Choose a correct tag for inserting image:</p>
  <input type="radio" name="q2" /> <img> <br/>
  <input type="radio" name="q2" /> <image> <br/>

  <button type="submit">Submit</button>
</form>`}
          </pre>

          {/* Project 4 */}
          <h2>4. Landing Page</h2>
          <p>
            Create a small business or travel landing page with sections like
            Hero, About, Services, and Contact.
          </p>
          <pre>
{`<header>
  <h1>Travel With Us</h1>
  <p>Explore the world with amazing packages</p>
  <button>Book Now</button>
</header>
<section>
  <h2>Our Services</h2>
  <ul>
    <li>Flight Booking</li>
    <li>Hotel Reservation</li>
    <li>Tour Packages</li>
  </ul>
</section>`}
          </pre>

          {/* Project 5 */}
          <h2>5. Resume Page</h2>
          <p>
            Create a simple resume page using headings, lists, and tables for
            education and skills.
          </p>
          <pre>
{`<h1>John Doe</h1>
<h2>Education</h2>
<table border="1">
  <tr><th>Year</th><th>Degree</th><th>College</th></tr>
  <tr><td>2022</td><td>B.Tech</td><td>XYZ University</td></tr>
</table>
<h2>Skills</h2>
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>`}
          </pre>

          {/* Summary */}
          <h2>Advantages of Projects</h2>
          <ul>
            <li>Hands-on practice of HTML tags</li>
            <li>Improves creativity and design skills</li>
            <li>Helps in building a portfolio</li>
            <li>Boosts confidence in web development</li>
          </ul>

          <h2>Real-life Use Cases</h2>
          <ul>
            <li>Portfolio websites</li>
            <li>Business landing pages</li>
            <li>Interactive forms (quizzes, surveys)</li>
            <li>Online resumes</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
