import React from "react";
import { Link } from "react-router-dom";
import "./Tables.css";

export default function Tables() {
  return (
    <div className="tables-page">
      {/* Back button */}
      <Link to="/html" className="tables-btn">
        ⬅ Back to Home
      </Link>

      <h1>HTML Tables</h1>

      <div className="tables-grid">
        <div className="tables-box">
          <p>
            <b>HTML Tables</b> are used to organize and display data in rows and
            columns. Each table consists of rows (<code>&lt;tr&gt;</code>) and
            cells (<code>&lt;td&gt;</code> or <code>&lt;th&gt;</code>).
          </p>

          <h2>Basic Table Structure</h2>
          <pre>
{`<table border="1">
  <tr>
    <th>Name</th>
    <th>Age</th>
    <th>Country</th>
  </tr>
  <tr>
    <td>John</td>
    <td>25</td>
    <td>USA</td>
  </tr>
  <tr>
    <td>Asha</td>
    <td>22</td>
    <td>India</td>
  </tr>
</table>`}
          </pre>

          <h2>Important Table Tags</h2>
          <ul>
            <li><b>&lt;table&gt;</b> → Defines a table</li>
            <li><b>&lt;tr&gt;</b> → Table row</li>
            <li><b>&lt;td&gt;</b> → Table cell (data)</li>
            <li><b>&lt;th&gt;</b> → Table header (bold & centered)</li>
            <li><b>&lt;caption&gt;</b> → Adds title to table</li>
            <li><b>&lt;thead&gt;</b>, <b>&lt;tbody&gt;</b>, <b>&lt;tfoot&gt;</b> → Group rows</li>
          </ul>

          <h2>Example with Thead, Tbody, Tfoot</h2>
          <pre>
{`<table border="1">
  <caption>Student Marks</caption>
  <thead>
    <tr>
      <th>Name</th>
      <th>Math</th>
      <th>Science</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Kumar</td>
      <td>85</td>
      <td>90</td>
    </tr>
    <tr>
      <td>Anita</td>
      <td>92</td>
      <td>88</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>Total Students</td>
      <td colspan="2">2</td>
    </tr>
  </tfoot>
</table>`}
          </pre>

          <h2>Attributes</h2>
          <ul>
            <li><b>border</b> → Adds border around table</li>
            <li><b>cellpadding</b> → Space inside cell</li>
            <li><b>cellspacing</b> → Space between cells</li>
            <li><b>colspan</b> → Merge columns</li>
            <li><b>rowspan</b> → Merge rows</li>
            <li><b>width / height</b> → Set table size</li>
          </ul>

          <h3>Example: Using Rowspan & Colspan</h3>
          <pre>
{`<table border="1">
  <tr>
    <th rowspan="2">Name</th>
    <th colspan="2">Scores</th>
  </tr>
  <tr>
    <th>Math</th>
    <th>Science</th>
  </tr>
  <tr>
    <td>Rahul</td>
    <td>80</td>
    <td>85</td>
  </tr>
</table>`}
          </pre>

          <h2>Styling Tables with CSS</h2>
          <pre>
{`table {
  width: 80%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: center;
}

th {
  background-color: #4CAF50;
  color: white;
}

tr:nth-child(even) {
  background-color: #f2f2f2;
}` }
          </pre>

          <h2>Advanced Features</h2>
          <ul>
            <li>Responsive tables using <code>overflow-x: auto;</code></li>
            <li>Highlight row on hover with <code>tr:hover</code></li>
            <li>Fixed header using CSS <code>position: sticky</code></li>
          </ul>

          <h3>Responsive Example</h3>
          <pre>
{`<div style="overflow-x:auto;">
  <table>
    <tr>
      <th>Product</th>
      <th>Price</th>
      <th>Quantity</th>
    </tr>
    <tr>
      <td>Laptop</td>
      <td>$800</td>
      <td>2</td>
    </tr>
    <tr>
      <td>Phone</td>
      <td>$500</td>
      <td>3</td>
    </tr>
  </table>
</div>`}
          </pre>
        </div>
      </div>
    </div>
  );
}
