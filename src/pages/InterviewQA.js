import React from "react";
import { Link } from "react-router-dom";
import "./InterviewQA.css";

export default function InterviewQA() {
  const questions = [
    {
      q: "1. What is HTML?",
      a: "HTML stands for HyperText Markup Language. It is the standard language used to create the structure of web pages."
    },
    {
      q: "2. What are HTML tags?",
      a: "HTML tags are predefined keywords used to tell the browser how to display content. Example: <p>, <h1>, <img>."
    },
    {
      q: "3. Difference between <div> and <span>?",
      a: "<div> is a block-level element (occupies full width), while <span> is an inline element (fits within the content)."
    },
    {
      q: "4. What are semantic HTML elements?",
      a: "Semantic elements clearly define their meaning. Examples: <header>, <footer>, <article>, <section>."
    },
    {
      q: "5. What is the difference between HTML and XHTML?",
      a: "HTML is more flexible, while XHTML is stricter and follows XML rules (all tags must be properly closed, lowercase, nested)."
    },
    {
      q: "6. What is the difference between inline, block, and inline-block elements?",
      a: "Block: starts on a new line (<div>), Inline: doesn’t break the line (<span>), Inline-block: behaves like inline but accepts block styling."
    },
    {
      q: "7. What is the purpose of <meta> tag?",
      a: "The <meta> tag provides metadata about the page, like keywords, description, author, and viewport settings."
    },
    {
      q: "8. What is the difference between relative, absolute, and fixed URLs?",
      a: "Relative: relative to current page (/about), Absolute: full path (https://example.com/about), Fixed: same for all pages."
    },
    {
      q: "9. What is the difference between <strong> and <b>?",
      a: "<strong> means important text (semantic), <b> just makes text bold (non-semantic)."
    },
    {
      q: "10. What is the difference between <em> and <i>?",
      a: "<em> emphasizes text (semantic), <i> makes text italic without meaning (non-semantic)."
    },
    {
      q: "11. What is the difference between <ol>, <ul>, and <dl>?",
      a: "<ol> is ordered list, <ul> is unordered list, <dl> is description list with terms and definitions."
    },
    {
      q: "12. What are empty elements in HTML?",
      a: "Tags that don’t need closing tags, e.g., <img>, <br>, <hr>, <meta>, <link>."
    },
    {
      q: "13. Difference between HTML5 and HTML4?",
      a: "HTML5 introduced new semantic tags (<article>, <section>), multimedia support (<video>, <audio>), canvas, localStorage, etc."
    },
    {
      q: "14. What is the difference between relative and absolute positioning in CSS?",
      a: "Relative: positioned relative to itself. Absolute: positioned relative to nearest positioned ancestor."
    },
    {
      q: "15. What is the use of DOCTYPE in HTML?",
      a: "DOCTYPE tells the browser which version of HTML is being used, ensuring correct rendering."
    },
    {
      q: "16. What is the difference between localStorage, sessionStorage, and cookies?",
      a: "localStorage: stores data permanently in browser. sessionStorage: stores data until tab closes. cookies: small data sent with server requests."
    },
    {
      q: "17. Difference between GET and POST methods?",
      a: "GET: Data sent in URL, not secure, limited size. POST: Data sent in body, secure, no size limit."
    },
    {
      q: "18. What are favicons?",
      a: "Favicons are small icons displayed in the browser tab, usually set using <link rel='icon'>."
    },
    {
      q: "19. Difference between inline CSS, internal CSS, and external CSS?",
      a: "Inline: directly inside element, Internal: inside <style> in <head>, External: linked via CSS file."
    },
    {
      q: "20. What is the difference between <iframe> and <frame>?",
      a: "<iframe> is inline frame used in HTML5, <frame> (obsolete) was used in HTML4 for dividing browser window."
    }
  ];

  return (
    <div className="qa-page">
      <Link to="/html" className="qa-btn">⬅ Back to Home</Link>
      <h1>HTML Interview Q&A</h1>
      <div className="qa-list">
        {questions.map((item, index) => (
          <div key={index} className="qa-box">
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
