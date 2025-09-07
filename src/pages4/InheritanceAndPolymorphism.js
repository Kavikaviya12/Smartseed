// InheritanceAndPolymorphism.js
import React from "react";
import { Link } from "react-router-dom";
import "./InheritanceAndPolymorphism.css";

export default function InheritanceAndPolymorphism() {
  return (
    <div className="corejava-page">
      <Link to="/java" className="corejava-back-btn">⬅ Back</Link>
      <h1>Core Java: Inheritance & Polymorphism</h1>

      <div className="corejava-content">

        <h2>1. What is Inheritance?</h2>
        <p>
          Inheritance is a mechanism where one class acquires the properties and behaviors (fields and methods) of another class. 
          It promotes code reusability and establishes a hierarchical relationship between classes.
        </p>

        <h2>2. Types of Inheritance in Java</h2>
        <ul>
          <li><b>Single Inheritance:</b> A class inherits from one superclass.</li>
          <li><b>Multilevel Inheritance:</b> A class inherits from a class which itself inherits another class.</li>
          <li><b>Hierarchical Inheritance:</b> Multiple classes inherit from one superclass.</li>
          <li><b>Multiple Inheritance:</b> Not supported with classes in Java (can be achieved via interfaces).</li>
        </ul>

        <h2>3. Single Inheritance Example</h2>
        <pre>{`class Animal {
    void eat() { System.out.println("Animal is eating"); }
}

class Dog extends Animal {
    void bark() { System.out.println("Dog is barking"); }
}

public class TestInheritance {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();  // inherited method
        d.bark();
    }
}`}</pre>

        <h2>4. Multilevel Inheritance Example</h2>
        <pre>{`class Animal {
    void eat() { System.out.println("Animal eats"); }
}

class Mammal extends Animal {
    void walk() { System.out.println("Mammal walks"); }
}

class Dog extends Mammal {
    void bark() { System.out.println("Dog barks"); }
}

public class TestMultilevel {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
        d.walk();
        d.bark();
    }
}`}</pre>

        <h2>5. What is Polymorphism?</h2>
        <p>
          Polymorphism allows objects to take multiple forms. There are two types in Java:
        </p>
        <ul>
          <li><b>Compile-time Polymorphism (Method Overloading):</b> Same method name with different parameters.</li>
          <li><b>Runtime Polymorphism (Method Overriding):</b> Subclass provides a specific implementation of a method in superclass.</li>
        </ul>

        <h2>6. Method Overloading Example</h2>
        <pre>{`class Calculator {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
}

public class TestOverloading {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        System.out.println(c.add(10, 20));     // 30
        System.out.println(c.add(3.5, 2.5));   // 6.0
    }
}`}</pre>

        <h2>7. Method Overriding Example</h2>
        <pre>{`class Animal {
    void sound() { System.out.println("Animal makes sound"); }
}

class Cat extends Animal {
    @Override
    void sound() { System.out.println("Cat meows"); }
}

public class TestOverriding {
    public static void main(String[] args) {
        Animal a = new Cat();
        a.sound(); // Runtime polymorphism, Output: Cat meows
    }
}`}</pre>

        <h2>8. Super Keyword</h2>
        <p>
          The <b>super</b> keyword refers to the parent class and is used to access parent class methods, constructors, or variables.
        </p>
        <pre>{`class Animal {
    void eat() { System.out.println("Animal eats"); }
}

class Dog extends Animal {
    void eat() {
        super.eat();  // call parent class method
        System.out.println("Dog eats bones");
    }
}

public class TestSuper {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
    }
}`}</pre>

        <h2>9. Best Practices for Inheritance & Polymorphism</h2>
        <ul>
          <li>Favor composition over inheritance when possible.</li>
          <li>Keep inheritance hierarchies shallow to avoid complexity.</li>
          <li>Use @Override annotation to ensure correct overriding.</li>
          <li>Encapsulate fields to prevent unwanted modification.</li>
          <li>Use interfaces for multiple behaviors instead of multiple inheritance.</li>
        </ul>

      </div>
    </div>
  );
}
