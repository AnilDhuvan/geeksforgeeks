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
    content: '# Introduction to Data Structures\n\nData structures are fundamental concepts in computer science that allow us to organize and store data efficiently.\n\n## What are Data Structures?\n\nA data structure is a particular way of organizing data in a computer so that it can be used effectively.',
    author: 'GeeksforGeeks',
    publishedDate: '2025-01-15',
    views: 15420,
    readTime: 5
  }
];

export const practiceProblems = [
  {
    id: 1,
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays',
    description: 'Given an array of integers, return indices of the two numbers that add up to a specific target.'
  }
];

export const courses = [
  { id: 1, name: '21 MERN Projects', price: 'Free', duration: '4 weeks' },
  { id: 2, name: 'Master DS & ML', price: '$99', duration: '12 weeks' },
  { id: 3, name: 'Master DevOps', price: '$79', duration: '8 weeks' }
];