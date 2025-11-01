// Mock data for GeeksforGeeks clone

export const categories = [
  { id: 1, name: 'DSA', slug: 'dsa', color: 'from-blue-500 to-blue-600', icon: 'Database' },
  { id: 2, name: 'Python', slug: 'python', color: 'from-orange-400 to-orange-500', icon: 'Code2' },
  { id: 3, name: 'Java', slug: 'java', color: 'from-pink-400 to-pink-500', icon: 'Coffee' },
  { id: 4, name: 'Web Development', slug: 'web-dev', color: 'from-red-400 to-red-500', icon: 'Globe' },
  { id: 5, name: 'Machine Learning', slug: 'ml', color: 'from-purple-500 to-purple-600', icon: 'Brain' },
  { id: 6, name: 'AI & Data Science', slug: 'ai-ds', color: 'from-green-500 to-green-600', icon: 'Sparkles' },
  { id: 7, name: 'System Design', slug: 'system-design', color: 'from-teal-500 to-teal-600', icon: 'Network' },
  { id: 8, name: 'DevOps', slug: 'devops', color: 'from-yellow-500 to-yellow-600', icon: 'GitBranch' },
  { id: 9, name: 'JavaScript', slug: 'javascript', color: 'from-yellow-400 to-yellow-500', icon: 'FileCode' },
  { id: 10, name: 'C++', slug: 'cpp', color: 'from-indigo-500 to-indigo-600', icon: 'Terminal' },
  { id: 11, name: 'Data Science', slug: 'data-science', color: 'from-cyan-500 to-cyan-600', icon: 'BarChart3' },
  { id: 12, name: 'SQL', slug: 'sql', color: 'from-blue-600 to-blue-700', icon: 'Database' }
];

export const articles = [
  {
    id: 1,
    title: 'Introduction to Data Structures',
    slug: 'introduction-to-data-structures',
    category: 'dsa',
    categoryName: 'DSA',
    excerpt: 'Learn the fundamentals of data structures and why they are important in programming.',
    content: `# Introduction to Data Structures

Data structures are fundamental concepts in computer science that allow us to organize and store data efficiently.

## What are Data Structures?

A data structure is a particular way of organizing data in a computer so that it can be used effectively. The idea is to reduce the space and time complexities of different tasks.

## Types of Data Structures

### 1. Linear Data Structures
- Arrays
- Linked Lists
- Stacks
- Queues

### 2. Non-Linear Data Structures
- Trees
- Graphs
- Hash Tables

## Example: Array Implementation

\`\`\`python
# Creating an array in Python
arr = [1, 2, 3, 4, 5]

# Accessing elements
print(arr[0])  # Output: 1

# Adding elements
arr.append(6)

# Iterating through array
for element in arr:
    print(element)
\`\`\`

## Time Complexity

| Operation | Time Complexity |
|-----------|----------------|
| Access    | O(1)           |
| Search    | O(n)           |
| Insertion | O(n)           |
| Deletion  | O(n)           |

## Conclusion

Understanding data structures is crucial for writing efficient code and solving complex problems.`,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-15',
    views: 15420,
    readTime: 5
  },
  {
    id: 2,
    title: 'Python Programming Language Tutorial',
    slug: 'python-programming-language',
    category: 'python',
    categoryName: 'Python',
    excerpt: 'Master Python programming from basics to advanced concepts with practical examples.',
    content: `# Python Programming Language

Python is a high-level, interpreted programming language known for its simplicity and versatility.

## Why Learn Python?

- **Easy to Learn**: Simple and readable syntax
- **Versatile**: Used in web development, data science, AI, automation
- **Large Community**: Extensive libraries and frameworks
- **High Demand**: One of the most sought-after programming languages

## Getting Started

### Your First Python Program

\`\`\`python
# Hello World in Python
print("Hello, World!")
\`\`\`

## Variables and Data Types

\`\`\`python
# Variables in Python
name = "John"           # String
age = 25               # Integer
height = 5.9           # Float
is_student = True      # Boolean

print(f"Name: {name}, Age: {age}")
\`\`\`

## Control Structures

### If-Else Statement

\`\`\`python
age = 18

if age >= 18:
    print("You are an adult")
else:
    print("You are a minor")
\`\`\`

### Loops

\`\`\`python
# For loop
for i in range(5):
    print(i)

# While loop
count = 0
while count < 5:
    print(count)
    count += 1
\`\`\`

## Functions

\`\`\`python
def greet(name):
    return f"Hello, {name}!"

result = greet("Alice")
print(result)  # Output: Hello, Alice!
\`\`\`

## Conclusion

Python is an excellent language for beginners and professionals alike. Start coding today!`,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-20',
    views: 32500,
    readTime: 10
  },
  {
    id: 3,
    title: 'Java Programming Basics',
    slug: 'java-programming-basics',
    category: 'java',
    categoryName: 'Java',
    excerpt: 'Learn Java fundamentals including OOP concepts, syntax, and best practices.',
    content: `# Java Programming Basics

Java is a versatile, object-oriented programming language used for building enterprise applications.

## Hello World Program

\`\`\`java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
\`\`\`

## Variables and Data Types

\`\`\`java
int age = 25;
double price = 99.99;
String name = "John";
boolean isActive = true;
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-18',
    views: 28300,
    readTime: 8
  },
  {
    id: 4,
    title: 'Web Development Roadmap 2025',
    slug: 'web-development-roadmap',
    category: 'web-dev',
    categoryName: 'Web Development',
    excerpt: 'Complete guide to becoming a full-stack web developer in 2025.',
    content: `# Web Development Roadmap 2025

## Frontend Development

### Essential Technologies
1. HTML5
2. CSS3
3. JavaScript (ES6+)
4. React.js
5. TypeScript

## Backend Development

### Languages
- Node.js
- Python (Django/Flask)
- Java (Spring Boot)`,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-22',
    views: 45600,
    readTime: 12
  },
  {
    id: 5,
    title: 'Machine Learning Fundamentals',
    slug: 'machine-learning-fundamentals',
    category: 'ml',
    categoryName: 'Machine Learning',
    excerpt: 'Introduction to machine learning concepts, algorithms, and applications.',
    content: `# Machine Learning Fundamentals

## What is Machine Learning?

Machine Learning is a subset of AI that enables systems to learn and improve from experience.

## Types of Machine Learning

1. **Supervised Learning**: Learning from labeled data
2. **Unsupervised Learning**: Finding patterns in unlabeled data
3. **Reinforcement Learning**: Learning through trial and error

## Example: Linear Regression

\`\`\`python
import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 6, 8, 10])

model = LinearRegression()
model.fit(X, y)

prediction = model.predict([[6]])
print(prediction)
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-25',
    views: 38900,
    readTime: 15
  },
  {
    id: 6,
    title: 'System Design Basics',
    slug: 'system-design-basics',
    category: 'system-design',
    categoryName: 'System Design',
    excerpt: 'Learn the fundamentals of designing scalable and reliable systems.',
    content: `# System Design Basics

## Key Concepts

### 1. Scalability
- Horizontal Scaling
- Vertical Scaling
- Load Balancing

### 2. Database Design
- SQL vs NoSQL
- Sharding
- Replication`,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-28',
    views: 52100,
    readTime: 20
  },
  {
    id: 7,
    title: 'JavaScript ES6+ Features',
    slug: 'javascript-es6-features',
    category: 'javascript',
    categoryName: 'JavaScript',
    excerpt: 'Explore modern JavaScript features including arrow functions, promises, async/await, and more.',
    content: `# JavaScript ES6+ Features

## Arrow Functions

\`\`\`javascript
// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;
\`\`\`

## Destructuring

\`\`\`javascript
const user = { name: 'John', age: 30 };
const { name, age } = user;

const numbers = [1, 2, 3];
const [first, second] = numbers;
\`\`\`

## Promises and Async/Await

\`\`\`javascript
// Promise
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data));

// Async/Await
async function fetchData() {
  const response = await fetch('https://api.example.com/data');
  const data = await response.json();
  return data;
}
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-26',
    views: 28400,
    readTime: 8
  },
  {
    id: 8,
    title: 'SQL Tutorial for Beginners',
    slug: 'sql-tutorial-beginners',
    category: 'sql',
    categoryName: 'SQL',
    excerpt: 'Master SQL from basics to advanced queries with practical examples.',
    content: `# SQL Tutorial for Beginners

## What is SQL?

SQL (Structured Query Language) is used to communicate with databases.

## Basic SQL Commands

### SELECT Statement

\`\`\`sql
SELECT * FROM users;
SELECT name, email FROM users WHERE age > 18;
\`\`\`

### INSERT Statement

\`\`\`sql
INSERT INTO users (name, email, age) 
VALUES ('John Doe', 'john@example.com', 25);
\`\`\`

### UPDATE Statement

\`\`\`sql
UPDATE users 
SET email = 'newemail@example.com' 
WHERE id = 1;
\`\`\`

### DELETE Statement

\`\`\`sql
DELETE FROM users WHERE id = 1;
\`\`\`

## JOIN Operations

\`\`\`sql
SELECT users.name, orders.product
FROM users
INNER JOIN orders ON users.id = orders.user_id;
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-24',
    views: 35200,
    readTime: 12
  },
  {
    id: 9,
    title: 'C++ STL Complete Guide',
    slug: 'cpp-stl-complete-guide',
    category: 'cpp',
    categoryName: 'C++',
    excerpt: 'Comprehensive guide to C++ Standard Template Library with examples.',
    content: `# C++ STL Complete Guide

## Vectors

\`\`\`cpp
#include <vector>
using namespace std;

vector<int> v = {1, 2, 3, 4, 5};
v.push_back(6);
v.pop_back();

for(int x : v) {
    cout << x << " ";
}
\`\`\`

## Maps

\`\`\`cpp
#include <map>
map<string, int> mp;
mp["apple"] = 5;
mp["banana"] = 3;

for(auto p : mp) {
    cout << p.first << ": " << p.second << endl;
}
\`\`\`

## Sets

\`\`\`cpp
#include <set>
set<int> s = {3, 1, 4, 1, 5};
s.insert(2);
s.erase(1);
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-23',
    views: 22800,
    readTime: 15
  },
  {
    id: 10,
    title: 'DevOps CI/CD Pipeline',
    slug: 'devops-cicd-pipeline',
    category: 'devops',
    categoryName: 'DevOps',
    excerpt: 'Learn how to build automated CI/CD pipelines with Jenkins, Docker, and Kubernetes.',
    content: `# DevOps CI/CD Pipeline

## What is CI/CD?

Continuous Integration and Continuous Deployment automate software delivery.

## Jenkins Pipeline Example

\`\`\`groovy
pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                sh 'npm install'
                sh 'npm run build'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker build -t myapp .'
                sh 'kubectl apply -f deployment.yaml'
            }
        }
    }
}
\`\`\`

## Docker Compose

\`\`\`yaml
version: '3'
services:
  web:
    build: .
    ports:
      - "3000:3000"
  db:
    image: postgres
    environment:
      POSTGRES_PASSWORD: password
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-27',
    views: 31500,
    readTime: 18
  },
  {
    id: 11,
    title: 'AI and Neural Networks Basics',
    slug: 'ai-neural-networks-basics',
    category: 'ai-ds',
    categoryName: 'AI & Data Science',
    excerpt: 'Introduction to artificial intelligence and neural networks concepts.',
    content: `# AI and Neural Networks Basics

## What is AI?

Artificial Intelligence is the simulation of human intelligence by machines.

## Neural Network Example

\`\`\`python
import tensorflow as tf
from tensorflow import keras

model = keras.Sequential([
    keras.layers.Dense(128, activation='relu'),
    keras.layers.Dense(10, activation='softmax')
])

model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])

model.fit(x_train, y_train, epochs=10)
\`\`\`

## Types of AI
1. Narrow AI
2. General AI
3. Super AI`,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-29',
    views: 41200,
    readTime: 14
  },
  {
    id: 12,
    title: 'Data Science with Pandas',
    slug: 'data-science-pandas',
    category: 'data-science',
    categoryName: 'Data Science',
    excerpt: 'Master data manipulation and analysis with Python Pandas library.',
    content: `# Data Science with Pandas

## Reading Data

\`\`\`python
import pandas as pd

df = pd.read_csv('data.csv')
print(df.head())
\`\`\`

## Data Manipulation

\`\`\`python
# Filter rows
filtered = df[df['age'] > 25]

# Group by
grouped = df.groupby('category').mean()

# Sort values
sorted_df = df.sort_values('salary', ascending=False)
\`\`\`

## Data Visualization

\`\`\`python
import matplotlib.pyplot as plt

df['salary'].hist()
plt.show()
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-30',
    views: 27800,
    readTime: 11
  },
  {
    id: 13,
    title: 'React Hooks Complete Guide',
    slug: 'react-hooks-complete-guide',
    category: 'web-dev',
    categoryName: 'Web Development',
    excerpt: 'Master React Hooks including useState, useEffect, useContext, and custom hooks.',
    content: `# React Hooks Complete Guide

## useState

\`\`\`javascript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
\`\`\`

## useEffect

\`\`\`javascript
import { useEffect } from 'react';

function DataFetcher() {
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => console.log(data));
  }, []); // Empty array means run once
}
\`\`\`

## Custom Hooks

\`\`\`javascript
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [url]);
  
  return { data, loading };
}
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-31',
    views: 39400,
    readTime: 13
  },
  {
    id: 14,
    title: 'Binary Search Algorithm',
    slug: 'binary-search-algorithm',
    category: 'dsa',
    categoryName: 'DSA',
    excerpt: 'Learn binary search algorithm with implementation and complexity analysis.',
    content: `# Binary Search Algorithm

## How Binary Search Works

Binary search finds a target value in a sorted array by repeatedly dividing the search interval in half.

## Implementation

\`\`\`python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1

# Usage
arr = [1, 3, 5, 7, 9, 11, 13]
result = binary_search(arr, 7)
print(f"Found at index: {result}")
\`\`\`

## Time Complexity
- Best Case: O(1)
- Average Case: O(log n)
- Worst Case: O(log n)`,
    author: 'GeeksforGeeks',
    publishedDate: '2025-02-01',
    views: 44300,
    readTime: 9
  },
  {
    id: 15,
    title: 'Python Decorators Explained',
    slug: 'python-decorators-explained',
    category: 'python',
    categoryName: 'Python',
    excerpt: 'Understanding Python decorators with practical examples and use cases.',
    content: `# Python Decorators Explained

## What are Decorators?

Decorators allow you to modify the behavior of functions or classes.

## Basic Decorator

\`\`\`python
def my_decorator(func):
    def wrapper():
        print("Before function")
        func()
        print("After function")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()
\`\`\`

## Decorator with Arguments

\`\`\`python
def repeat(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def greet(name):
    print(f"Hello {name}")
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-02-02',
    views: 26700,
    readTime: 10
  },
  {
    id: 16,
    title: 'Java OOP Concepts',
    slug: 'java-oop-concepts',
    category: 'java',
    categoryName: 'Java',
    excerpt: 'Deep dive into Object-Oriented Programming concepts in Java.',
    content: `# Java OOP Concepts

## Classes and Objects

\`\`\`java
public class Car {
    private String brand;
    private int year;
    
    public Car(String brand, int year) {
        this.brand = brand;
        this.year = year;
    }
    
    public void displayInfo() {
        System.out.println(brand + " " + year);
    }
}

Car myCar = new Car("Toyota", 2024);
\`\`\`

## Inheritance

\`\`\`java
public class ElectricCar extends Car {
    private int batteryCapacity;
    
    public ElectricCar(String brand, int year, int battery) {
        super(brand, year);
        this.batteryCapacity = battery;
    }
}
\`\`\`

## Polymorphism

\`\`\`java
public interface Animal {
    void makeSound();
}

public class Dog implements Animal {
    public void makeSound() {
        System.out.println("Woof!");
    }
}
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-02-03',
    views: 33900,
    readTime: 12
  },
  {
    id: 17,
    title: 'Microservices Architecture',
    slug: 'microservices-architecture',
    category: 'system-design',
    categoryName: 'System Design',
    excerpt: 'Learn microservices architecture patterns, best practices, and implementation.',
    content: `# Microservices Architecture

## What are Microservices?

Microservices architecture breaks applications into small, independent services.

## Key Principles

1. Single Responsibility
2. Independent Deployment
3. Decentralized Data Management
4. Failure Isolation

## API Gateway Pattern

\`\`\`javascript
// API Gateway
app.use('/users', userServiceProxy);
app.use('/orders', orderServiceProxy);
app.use('/payments', paymentServiceProxy);
\`\`\`

## Service Communication

- Synchronous: REST, gRPC
- Asynchronous: Message Queues (RabbitMQ, Kafka)`,
    author: 'GeeksforGeeks',
    publishedDate: '2025-02-04',
    views: 48200,
    readTime: 16
  },
  {
    id: 18,
    title: 'Deep Learning with PyTorch',
    slug: 'deep-learning-pytorch',
    category: 'ml',
    categoryName: 'Machine Learning',
    excerpt: 'Build neural networks and train deep learning models using PyTorch.',
    content: `# Deep Learning with PyTorch

## Creating a Neural Network

\`\`\`python
import torch
import torch.nn as nn

class NeuralNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.fc1 = nn.Linear(784, 128)
        self.fc2 = nn.Linear(128, 10)
        self.relu = nn.ReLU()
    
    def forward(self, x):
        x = self.relu(self.fc1(x))
        x = self.fc2(x)
        return x

model = NeuralNet()
\`\`\`

## Training Loop

\`\`\`python
criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters())

for epoch in range(10):
    for data, target in train_loader:
        optimizer.zero_grad()
        output = model(data)
        loss = criterion(output, target)
        loss.backward()
        optimizer.step()
\`\`\``,
    author: 'GeeksforGeeks',
    publishedDate: '2025-02-05',
    views: 36800,
    readTime: 17
  }
];

export const practiceProblems = [
  {
    id: 1,
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays',
    description: 'Given an array of integers, return indices of the two numbers that add up to a specific target.'
  },
  {
    id: 2,
    title: 'Reverse Linked List',
    difficulty: 'Medium',
    category: 'Linked List',
    description: 'Reverse a singly linked list.'
  },
  {
    id: 3,
    title: 'Binary Tree Level Order Traversal',
    difficulty: 'Medium',
    category: 'Trees',
    description: 'Given a binary tree, return the level order traversal of its nodes values.'
  },
  {
    id: 4,
    title: 'Maximum Subarray',
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    description: 'Find the contiguous subarray with the largest sum.'
  },
  {
    id: 5,
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    category: 'Stack',
    description: 'Given a string containing just the characters "(", ")", "{", "}", "[" and "]", determine if the input string is valid.'
  },
  {
    id: 6,
    title: 'Merge Two Sorted Lists',
    difficulty: 'Easy',
    category: 'Linked List',
    description: 'Merge two sorted linked lists and return it as a sorted list.'
  },
  {
    id: 7,
    title: 'Longest Substring Without Repeating',
    difficulty: 'Medium',
    category: 'Strings',
    description: 'Find the length of the longest substring without repeating characters.'
  },
  {
    id: 8,
    title: 'Implement Queue using Stacks',
    difficulty: 'Easy',
    category: 'Queue',
    description: 'Implement a first in first out (FIFO) queue using only two stacks.'
  },
  {
    id: 9,
    title: 'Find Peak Element',
    difficulty: 'Medium',
    category: 'Binary Search',
    description: 'A peak element is an element that is strictly greater than its neighbors.'
  },
  {
    id: 10,
    title: 'Clone Graph',
    difficulty: 'Hard',
    category: 'Graph',
    description: 'Return a deep copy of the graph.'
  },
  {
    id: 11,
    title: 'Word Break',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    description: 'Given a string s and a dictionary of strings wordDict, return true if s can be segmented.'
  },
  {
    id: 12,
    title: 'Merge Intervals',
    difficulty: 'Medium',
    category: 'Arrays',
    description: 'Given an array of intervals, merge all overlapping intervals.'
  }
];

export const courses = [
  { id: 1, name: '21 MERN Projects', price: 'Free', duration: '4 weeks' },
  { id: 2, name: 'Master DS & ML', price: '$99', duration: '12 weeks' },
  { id: 3, name: 'Master DevOps', price: '$79', duration: '8 weeks' },
  { id: 4, name: 'Full Stack Development', price: '$149', duration: '16 weeks' },
  { id: 5, name: 'Python for Data Science', price: '$89', duration: '10 weeks' },
  { id: 6, name: 'Java Spring Boot', price: '$119', duration: '14 weeks' },
  { id: 7, name: 'React & Redux Mastery', price: '$79', duration: '8 weeks' },
  { id: 8, name: 'System Design Interview', price: '$129', duration: '6 weeks' }
];