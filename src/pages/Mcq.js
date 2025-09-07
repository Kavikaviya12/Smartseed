import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Mcq.css";

export default function Mcq() {
  const questions = [
    {
      question: "1. What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "Hyperlinks and Text Marking Language",
      ],
      answer: "Hyper Text Markup Language",
    },
    {
      question: "2. Which tag is used to display an image?",
      options: ["<image>", "<img>", "<src>", "<picture>"],
      answer: "<img>",
    },
    {
      question: "3. Which HTML element is used for the largest heading?",
      options: ["<h6>", "<heading>", "<h1>", "<head>"],
      answer: "<h1>",
    },
    {
      question: "4. Which tag is used to create a hyperlink?",
      options: ["<a>", "<link>", "<href>", "<url>"],
      answer: "<a>",
    },
    {
      question: "5. Which attribute is used to provide an alternate text for an image?",
      options: ["title", "alt", "src", "href"],
      answer: "alt",
    },
    {
      question: "6. Which tag is used to insert a line break?",
      options: ["<br>", "<break>", "<lb>", "<line>"],
      answer: "<br>",
    },
    {
      question: "7. Which tag is used to insert a horizontal line?",
      options: ["<hr>", "<line>", "<tr>", "<break>"],
      answer: "<hr>",
    },
    {
      question: "8. What is the correct HTML element for inserting a paragraph?",
      options: ["<para>", "<p>", "<paragraph>", "<text>"],
      answer: "<p>",
    },
    {
      question: "9. Which HTML element defines important text?",
      options: ["<b>", "<strong>", "<important>", "<i>"],
      answer: "<strong>",
    },
    {
      question: "10. Which tag is used to create an ordered list?",
      options: ["<ul>", "<ol>", "<li>", "<list>"],
      answer: "<ol>",
    },
    {
      question: "11. Which tag is used to create an unordered list?",
      options: ["<ol>", "<ul>", "<li>", "<list>"],
      answer: "<ul>",
    },
    {
      question: "12. Which tag is used to define a table row?",
      options: ["<tr>", "<td>", "<th>", "<row>"],
      answer: "<tr>",
    },
    {
      question: "13. Which tag is used to define a table cell?",
      options: ["<td>", "<tr>", "<th>", "<cell>"],
      answer: "<td>",
    },
    {
      question: "14. Which tag is used for table header?",
      options: ["<td>", "<tr>", "<th>", "<header>"],
      answer: "<th>",
    },
    {
      question: "15. Which tag is used to embed a video?",
      options: ["<media>", "<video>", "<movie>", "<embed>"],
      answer: "<video>",
    },
    {
      question: "16. Which tag is used to embed audio?",
      options: ["<media>", "<sound>", "<audio>", "<music>"],
      answer: "<audio>",
    },
    {
      question: "17. Which HTML tag is used for dropdown lists?",
      options: ["<input>", "<dropdown>", "<select>", "<option>"],
      answer: "<select>",
    },
    {
      question: "18. Which input type is used for selecting multiple options?",
      options: ["checkbox", "radio", "text", "button"],
      answer: "checkbox",
    },
    {
      question: "19. Which input type allows only one option selection?",
      options: ["checkbox", "radio", "text", "dropdown"],
      answer: "radio",
    },
    {
      question: "20. Which HTML element is used to define inline styles?",
      options: ["style", "css", "script", "design"],
      answer: "style",
    },
    {
      question: "21. Which attribute is used to open a link in a new tab?",
      options: ['target="_blank"', 'href="_new"', 'open="new"', 'window="tab"'],
      answer: 'target="_blank"',
    },
    {
      question: "22. Which tag is used to define metadata about an HTML document?",
      options: ["<meta>", "<head>", "<title>", "<info>"],
      answer: "<meta>",
    },
    {
      question: "23. Which HTML tag is used to display preformatted text?",
      options: ["<code>", "<pre>", "<format>", "<fixed>"],
      answer: "<pre>",
    },
    {
      question: "24. Which tag is used to insert a checkbox?",
      options: ['<input type="checkbox">', "<check>", "<cb>", "<option>"],
      answer: '<input type="checkbox">',
    },
    {
      question: "25. Which tag is used to insert a radio button?",
      options: ['<input type="radio">', "<radio>", "<rb>", "<option>"],
      answer: '<input type="radio">',
    },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (option) => {
    setSelected(option);
  };

  const handleNext = () => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }

    setSelected("");

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setSelected("");
    setShowResult(false);
  };

  return (
    <div className="mcq-page">
      <Link to="/html" className="mcq-btn">
        ⬅ Back to Home
      </Link>

      <h1>HTML MCQ Quiz</h1>

      {!showResult ? (
        <div className="mcq-box">
          <h2>{questions[current].question}</h2>
          <div className="mcq-options">
            {questions[current].options.map((option, i) => (
              <button
                key={i}
                className={`option-btn ${
                  selected === option ? "selected" : ""
                }`}
                onClick={() => handleOptionClick(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            className="next-btn"
            onClick={handleNext}
            disabled={!selected}
          >
            {current + 1 === questions.length ? "Finish" : "Next"}
          </button>
        </div>
      ) : (
        <div className="result-box">
          <h2>Quiz Completed 🎉</h2>
          <p>
            Your Score: <b>{score}</b> / {questions.length}
          </p>
          <button className="restart-btn" onClick={handleRestart}>
            Restart Quiz
          </button>
        </div>
      )}
    </div>
  );
}
