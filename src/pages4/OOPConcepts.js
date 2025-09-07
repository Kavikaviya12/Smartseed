// OOPConcepts.js
import React from "react";
import { Link } from "react-router-dom";
import "./OOPConcepts.css";

export default function OOPConcepts() {
  return (
    <div className="corejava-page">
      <Link to="/java" className="corejava-back-btn">⬅ Back</Link>
      <h1>Core Java: OOP Concepts</h1>

      <div className="corejava-content">

        <h2>1. What is OOP?</h2>
        <p>
          Object-Oriented Programming (OOP) is a programming paradigm based on the concept of <b>objects</b>, 
          which contain <b>data</b> (fields/attributes) and <b>methods</b> (functions) to operate on the data.
        </p>

        <h2>2. Core Concepts of OOP</h2>
        <ul>
          <li><b>Class:</b> Blueprint or template for creating objects.</li>
          <li><b>Object:</b> Instance of a class.</li>
          <li><b>Encapsulation:</b> Wrapping data and methods together; controlling access using access modifiers.</li>
          <li><b>Inheritance:</b> Mechanism to acquire properties and behaviors from another class.</li>
          <li><b>Polymorphism:</b> Ability of a method or object to take multiple forms.</li>
          <li><b>Abstraction:</b> Hiding implementation details and showing only functionality.</li>
        </ul>

        <h2>3. Class and Object Example</h2>
        <pre>{`public class Person {
    String name;
    int age;

    void introduce() {
        System.out.println("Hi, I am " + name + " and I am " + age + " years old.");
    }

    public static void main(String[] args) {
        Person p1 = new Person();
        p1.name = "Mothish";
        p1.age = 23;
        p1.introduce();
    }
}`}</pre>

        <h2>4. Encapsulation Example</h2>
        <p>Use <b>private</b> fields and provide getters and setters.</p>
        <pre>{`public class Student {
    private String name;
    private int age;

    public void setName(String name) { this.name = name; }
    public String getName() { return name; }

    public void setAge(int age) { this.age = age; }
    public int getAge() { return age; }

    public static void main(String[] args){
        Student s = new Student();
        s.setName("Mothish");
        s.setAge(23);
        System.out.println(s.getName() + " is " + s.getAge() + " years old.");
    }
}`}</pre>

        <h2>5. Inheritance Example</h2>
        <pre>{`class Animal {
    void eat() { System.out.println("Eating..."); }
}

class Dog extends Animal {
    void bark() { System.out.println("Barking..."); }
}

public class TestInheritance {
    public static void main(String[] args){
        Dog d = new Dog();
        d.eat();  // inherited method
        d.bark();
    }
}`}</pre>

        <h2>6. Polymorphism Example</h2>
        <p>Compile-time (method overloading) and runtime (method overriding).</p>
        <pre>{`// Method Overloading
class Calculator {
    int add(int a, int b) { return a+b; }
    double add(double a, double b) { return a+b; }
}

// Method Overriding
class Animal {
    void sound() { System.out.println("Animal sound"); }
}
class Cat extends Animal {
    @Override
    void sound() { System.out.println("Meow"); }
}`}</pre>

        <h2>7. Abstraction Example</h2>
        <p>Use abstract classes or interfaces to hide implementation details.</p>
        <pre>{`abstract class Shape {
    abstract void draw();
}

class Circle extends Shape {
    void draw() { System.out.println("Drawing Circle"); }
}

public class TestAbstraction {
    public static void main(String[] args){
        Shape s = new Circle();
        s.draw(); // Output: Drawing Circle
    }
}`}</pre>

        <h2>8. Best Practices</h2>
        <ul>
          <li>Design classes with single responsibility (SRP).</li>
          <li>Use encapsulation to protect data.</li>
          <li>Favor composition over inheritance where possible.</li>
          <li>Use meaningful class and method names.</li>
          <li>Keep methods small and focused.</li>
          <li>Document classes and methods with JavaDoc for clarity.</li>
        </ul>

      </div>
    </div>
  );
}
