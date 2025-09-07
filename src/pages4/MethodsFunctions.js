// MethodsFunctions.js
import React from "react";
import { Link } from "react-router-dom";
import "./MethodsFunctions.css";

export default function MethodsFunctions() {
  return (
    <div className="corejava-page">
      <Link to="/java" className="corejava-back-btn">⬅ Back</Link>
      <h1>Java Methods / Functions</h1>

      <div className="corejava-content">

        <h2>1. What is a Method?</h2>
        <p>
          A method is a block of code that performs a specific task, defined once and can be called multiple times.
          Methods help in **code reusability**, **modularity**, and **better readability**.
        </p>

        <h2>2. Syntax of a Method</h2>
        <pre>{`returnType methodName(parameters){
    // method body
    // optional return statement
}`}</pre>

        <h2>3. Example: Simple Method</h2>
        <pre>{`public class Demo {
    public static void greet() {
        System.out.println("Hello, Java!");
    }

    public static void main(String[] args) {
        greet(); // Calling the method
    }
}`}</pre>

        <h2>4. Method with Parameters</h2>
        <p>Parameters allow passing values to methods.</p>
        <pre>{`public static void greetPerson(String name) {
    System.out.println("Hello, " + name + "!");
}

public static void main(String[] args) {
    greetPerson("Mothish"); // Output: Hello, Mothish!
}`}</pre>

        <h2>5. Method with Return Type</h2>
        <p>Methods can return a value using the <b>return</b> statement.</p>
        <pre>{`public static int addNumbers(int a, int b){
    return a + b;
}

public static void main(String[] args) {
    int result = addNumbers(5, 3);
    System.out.println(result); // Output: 8
}`}</pre>

        <h2>6. Method Overloading</h2>
        <p>Multiple methods with the same name but different parameters.</p>
        <pre>{`public static int multiply(int a, int b){
    return a * b;
}

public static double multiply(double a, double b){
    return a * b;
}

public static void main(String[] args) {
    System.out.println(multiply(3, 4));    // Output: 12
    System.out.println(multiply(2.5, 3.0));// Output: 7.5
}`}</pre>

        <h2>7. Recursion</h2>
        <p>A method can call itself; useful for problems like factorial, Fibonacci, etc.</p>
        <pre>{`public static int factorial(int n){
    if(n == 0) return 1;
    return n * factorial(n - 1);
}

public static void main(String[] args) {
    System.out.println(factorial(5)); // Output: 120
}`}</pre>

        <h2>8. Pass by Value</h2>
        <p>Java methods always receive a copy of the argument. Changes inside the method do not affect the original variable.</p>
        <pre>{`public static void changeValue(int num){
    num = 100;
}

public static void main(String[] args){
    int x = 50;
    changeValue(x);
    System.out.println(x); // Output: 50
}`}</pre>

        <h2>9. Best Practices</h2>
        <ul>
          <li>Use meaningful method names describing what the method does.</li>
          <li>Keep methods short and focused on a single task.</li>
          <li>Avoid deep nesting inside methods.</li>
          <li>Use parameters and return types to make methods flexible and reusable.</li>
          <li>Document methods using JavaDoc comments for clarity.</li>
        </ul>

      </div>
    </div>
  );
}
