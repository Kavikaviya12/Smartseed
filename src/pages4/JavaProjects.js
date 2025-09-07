// Project.js
import React from "react";
import { Link } from "react-router-dom";
import "./Project.css";

export default function Project() {
  return (
    <div className="corejava-page">
      <Link to="/java" className="corejava-back-btn">⬅ Back</Link>
      <h1>Core Java Mini Projects</h1>

      <div className="corejava-content">

        <h2>1. Simple Calculator</h2>
        <p>
          A console-based calculator to perform basic arithmetic operations like addition, subtraction, multiplication, and division.
        </p>
        <pre>{`import java.util.Scanner;

public class Calculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter first number: ");
        double num1 = sc.nextDouble();
        System.out.print("Enter second number: ");
        double num2 = sc.nextDouble();
        System.out.print("Choose operation (+, -, *, /): ");
        char op = sc.next().charAt(0);

        double result = 0;
        switch(op) {
            case '+': result = num1 + num2; break;
            case '-': result = num1 - num2; break;
            case '*': result = num1 * num2; break;
            case '/': result = num1 / num2; break;
            default: System.out.println("Invalid operation"); return;
        }

        System.out.println("Result: " + result);
    }
}`}</pre>

        <h2>2. Bank Account Management System</h2>
        <p>
          A simple banking system to manage accounts, deposit, withdraw, and check balance using OOP concepts.
        </p>
        <pre>{`class BankAccount {
    private String accountNumber;
    private double balance;

    public BankAccount(String accountNumber, double initialBalance) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }

    public void deposit(double amount) {
        balance += amount;
    }

    public void withdraw(double amount) {
        if(amount <= balance) balance -= amount;
        else System.out.println("Insufficient funds");
    }

    public void displayBalance() {
        System.out.println("Balance: " + balance);
    }
}

public class BankTest {
    public static void main(String[] args) {
        BankAccount account = new BankAccount("12345", 1000);
        account.deposit(500);
        account.withdraw(200);
        account.displayBalance();
    }
}`}</pre>

        <h2>3. Student Management System</h2>
        <p>
          Store and manage student details using classes and arrays. Includes adding, viewing, and calculating grades.
        </p>
        <pre>{`class Student {
    String name;
    int rollNo;
    double marks;

    Student(String name, int rollNo, double marks) {
        this.name = name;
        this.rollNo = rollNo;
        this.marks = marks;
    }

    void display() {
        System.out.println("Name: " + name + ", Roll No: " + rollNo + ", Marks: " + marks);
    }
}

public class StudentManagement {
    public static void main(String[] args) {
        Student[] students = {
            new Student("Alice", 1, 85.5),
            new Student("Bob", 2, 90.0),
            new Student("Charlie", 3, 78.5)
        };

        for(Student s : students) {
            s.display();
        }
    }
}`}</pre>

        <h2>4. Library Management System</h2>
        <p>
          A mini-library project to manage books, issue/return books, and view available inventory using classes and ArrayList.
        </p>
        <pre>{`import java.util.ArrayList;

class Book {
    String title;
    boolean issued;

    Book(String title) {
        this.title = title;
        this.issued = false;
    }
}

public class Library {
    public static void main(String[] args) {
        ArrayList<Book> books = new ArrayList<>();
        books.add(new Book("Java Basics"));
        books.add(new Book("OOP in Java"));
        books.add(new Book("Data Structures"));

        // Issue book
        books.get(0).issued = true;

        // Display available books
        for(Book b : books) {
            System.out.println(b.title + " - " + (b.issued ? "Issued" : "Available"));
        }
    }
}`}</pre>

        <h2>5. Tic-Tac-Toe Game (Console)</h2>
        <p>
          A simple console-based Tic-Tac-Toe game using 2D arrays and loops.
        </p>
        <pre>{`// Basic structure
// Board represented by char[3][3], X and O moves, check winner after each move
// Use Scanner for player input`}</pre>

        <h2>6. Tips for Mini Projects</h2>
        <ul>
          <li>Start with console-based projects before GUI.</li>
          <li>Use classes and objects for modular code.</li>
          <li>Test each functionality separately.</li>
          <li>Document your code and maintain readability.</li>
          <li>Try to add extra features like search, sort, or simple file handling.</li>
        </ul>

      </div>
    </div>
  );
}