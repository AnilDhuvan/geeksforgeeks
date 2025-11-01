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