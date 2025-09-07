// MCQ.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Mcq.css"; // Make sure this CSS matches your class names

export default function MCQ() {
  const questions = [
    { question: "What is the default value of a local variable in Java?", options: ["0", "null", "Depends on type", "No default value"], answer: "No default value" },
    { question: "Which of these is a valid declaration of a Java variable?", options: ["int 1num;", "int num1;", "float num;", "Both 2 and 3"], answer: "Both 2 and 3" },
    { question: "Which keyword is used to inherit a class in Java?", options: ["this", "super", "extends", "implements"], answer: "extends" },
    { question: "Which of the following is not a Java primitive type?", options: ["int", "boolean", "String", "char"], answer: "String" },
    { question: "What is the size of int in Java?", options: ["16 bit", "32 bit", "64 bit", "Depends on system"], answer: "32 bit" },
    { question: "Which method must be implemented by all threads?", options: ["run()", "start()", "execute()", "main()"], answer: "run()" },
    { question: "Which access modifier allows access only within the same package?", options: ["private", "protected", "default", "public"], answer: "default" },
    { question: "Which keyword prevents inheritance of a class?", options: ["final", "static", "super", "abstract"], answer: "final" },
    { question: "Which exception is checked at compile time?", options: ["IOException", "ArithmeticException", "NullPointerException", "All of the above"], answer: "IOException" },
    { question: "Which is not a core OOP principle?", options: ["Encapsulation", "Polymorphism", "Abstraction", "Compilation"], answer: "Compilation" },
    { question: "Which statement stops a loop in Java?", options: ["break", "continue", "exit", "return"], answer: "break" },
    { question: "Which operator is used for logical AND?", options: ["&", "&&", "|", "||"], answer: "&&" },
    { question: "Which keyword creates a new object?", options: ["create", "new", "make", "object"], answer: "new" },
    { question: "What is the superclass of all Java classes?", options: ["Object", "Class", "Root", "Main"], answer: "Object" },
    { question: "Which statements are true about Java interfaces?", options: ["Only abstract methods", "Can have default methods", "Can have static methods", "All of the above"], answer: "All of the above" },
    { question: "Which loop executes at least once?", options: ["for", "while", "do-while", "foreach"], answer: "do-while" },
    { question: "Which of these is immutable in Java?", options: ["String", "StringBuilder", "ArrayList", "HashMap"], answer: "String" },
    { question: "Which keywords are used for exception handling?", options: ["try", "catch", "finally", "All of the above"], answer: "All of the above" },
    { question: "Which creates a thread in Java?", options: ["Thread class", "Runnable interface", "Both 1 and 2", "None"], answer: "Both 1 and 2" },
    { question: "What is the default value of a boolean variable?", options: ["true", "false", "0", "null"], answer: "false" },
    { question: "Which package contains the Scanner class?", options: ["java.io", "java.util", "java.lang", "java.net"], answer: "java.util" },
    { question: "Which achieves runtime polymorphism?", options: ["Method Overloading", "Method Overriding", "Abstract Class", "Interface"], answer: "Method Overriding" },
    { question: "Which is not a Java loop?", options: ["for", "do-while", "repeat", "while"], answer: "repeat" },
    { question: "Which handles multiple exceptions in one block?", options: ["try", "multi-catch", "finally", "throw"], answer: "multi-catch" },
    { question: "Which reads input from the user?", options: ["Scanner", "BufferedReader", "Console", "All of the above"], answer: "All of the above" },
  ];

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (option) => {
    setSelected(option);
  };

  const handleNext = () => {
    if (selected === questions[current].answer) {
      setScore(prev => prev + 1);
    }

    if (current < questions.length - 1) {
      setCurrent(prev => prev + 1);
      setSelected(""); // reset selection
    } else {
      setShowScore(true);
    }
  };

  const handlePlayAgain = () => {
    setCurrent(0);
    setSelected("");
    setScore(0);
    setShowScore(false);
  };

  const currentQuestion = questions[current];

  return (
    <div className="java-mcq-page">
      <Link to="/java" className="java-back-btn">⬅ Back</Link>
      <h1>Core Java MCQs</h1>

      {showScore ? (
        <div className="java-mcq-content">
          <h2>Quiz Completed!</h2>
          <p>Your Score: {score} / {questions.length}</p>
          <button className="java-play-again-btn" onClick={handlePlayAgain}>
            Play Again
          </button>
        </div>
      ) : (
        currentQuestion && (
          <div className="java-mcq-content">
            <h2>Q{current + 1}. {currentQuestion.question}</h2>
            <div className="java-mcq-options">
              {currentQuestion.options.map((option, idx) => {
                const label = String.fromCharCode(65 + idx); // A, B, C, D
                return (
                  <button
                    key={idx}
                    className={`java-mcq-btn ${selected === option ? "selected" : ""}`}
                    onClick={() => handleAnswer(option)}
                  >
                    <span className="option-label">{label}.</span> {option}
                  </button>
                );
              })}
            </div>

            <button
              className="java-next-btn"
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
