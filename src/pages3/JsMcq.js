import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./JsMcq.css";

export default function JsMCQ() {
    const questions = [
  {
    question: "What is the output of 2 + '2' in JavaScript?",
    options: ["4", "'4'", "'22'", "NaN"],
    answer: "'22'",
  },
  {
    question: "Which keyword is used to declare a variable in JS?",
    options: ["var", "let", "const", "All of the above"],
    answer: "All of the above",
  },
  {
    question: "Which method converts JSON to a JS object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "None"],
    answer: "JSON.parse()",
  },
  {
    question: "What is the type of NaN in JS?",
    options: ["number", "string", "undefined", "object"],
    answer: "number",
  },
  {
    question: "Which operator is used for strict equality?",
    options: ["==", "===", "=", "!="],
    answer: "===",
  },
  {
    question: "Which function is used to parse a string to integer?",
    options: ["parseInt()", "parseFloat()", "Number()", "Int()"],
    answer: "parseInt()",
  },
  {
    question: "Which of these is a falsy value?",
    options: ["0", "''", "null", "All of the above"],
    answer: "All of the above",
  },
  {
    question: "Which method adds an element at the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()",
  },
  {
    question: "Which method removes the first element of an array?",
    options: ["pop()", "shift()", "splice()", "slice()"],
    answer: "shift()",
  },
  {
    question: "Which of these is NOT a JavaScript data type?",
    options: ["Number", "Boolean", "Float", "Symbol"],
    answer: "Float",
  },
  {
    question: "What is the output of typeof null?",
    options: ["null", "object", "undefined", "number"],
    answer: "object",
  },
  {
    question: "Which keyword creates a block-scoped variable?",
    options: ["var", "let", "const", "Both let and const"],
    answer: "Both let and const",
  },
  {
    question: "What will 1 + true return?",
    options: ["2", "1true", "NaN", "Error"],
    answer: "2",
  },
  {
    question: "Which method converts JS object to JSON string?",
    options: ["JSON.parse()", "JSON.stringify()", "Object.toJSON()", "None"],
    answer: "JSON.stringify()",
  },
  {
    question: "Which loop executes at least once?",
    options: ["for", "while", "do...while", "None"],
    answer: "do...while",
  },
  {
    question: "Which of the following is a function expression?",
    options: [
      "function foo() {}",
      "let foo = function() {}",
      "const foo = () => {}",
      "Both 2 and 3",
    ],
    answer: "Both 2 and 3",
  },
  {
    question: "What is 'this' in global context?",
    options: ["window", "undefined", "null", "document"],
    answer: "window",
  },
  {
    question: "Which operator returns true if any operand is true?",
    options: ["&&", "||", "!", "&", "|"],
    answer: "||",
  },
  {
    question: "Which method finds index of an element in an array?",
    options: ["find()", "indexOf()", "search()", "getIndex()"],
    answer: "indexOf()",
  },
  {
    question: "Which of these is immutable?",
    options: ["Object", "Array", "String", "Function"],
    answer: "String",
  },
  {
    question: "What does === compare?",
    options: ["Value only", "Type only", "Value and type", "Reference only"],
    answer: "Value and type",
  },
  {
    question: "Which keyword is used to handle exceptions?",
    options: ["catch", "try", "throw", "All of the above"],
    answer: "All of the above",
  },
  {
    question: "Which method merges arrays?",
    options: ["concat()", "merge()", "append()", "join()"],
    answer: "concat()",
  },
  {
    question: "Which method removes whitespace from both ends of a string?",
    options: ["trim()", "strip()", "slice()", "substring()"],
    answer: "trim()",
  },
  {
    question: "Which symbol is used for comments in JS?",
    options: ["//", "/* */", "#", "Both 1 and 2"],
    answer: "Both 1 and 2",
  },
];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === questions[current].answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent((prev) => prev + 1);
      setSelected("");
    } else {
      setShowScore(true);
    }
  };

  const handlePlayAgain = () => {
    setCurrent(0);
    setScore(0);
    setSelected("");
    setShowScore(false);
  };

  // Guard: Only render question if it exists
  const currentQuestion = questions[current];

  return (
    <div className="mcq-page">
      <Link to="/javascript" className="mcq-btn">⬅ Back</Link>
      <h1>JavaScript MCQs</h1>

      {showScore ? (
        <div className="score-box">
          <h2>Quiz Completed!</h2>
          <p>Your Score: {score} / {questions.length}</p>
          <button className="next-btn" onClick={handlePlayAgain}>
            Play Again
          </button>
        </div>
      ) : (
        currentQuestion && (
          <div className="question-box">
            <h2>Q{current + 1}. {currentQuestion.question}</h2>
            <ul>
              {currentQuestion.options.map((opt, idx) => (
                <li
                  key={idx}
                  className={`option ${selected === opt ? "selected" : ""}`}
                  onClick={() => handleAnswer(opt)}
                >
                  {opt}
                </li>
              ))}
            </ul>
            <button
              className="next-btn"
              onClick={handleNext}
              disabled={!selected}
            >
              {current === questions.length - 1 ? "Finish" : "Next Question →"}
            </button>
          </div>
        )
      )}
    </div>
  );
}
