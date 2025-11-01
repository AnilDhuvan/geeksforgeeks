import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const topicNav = [
  { name: 'DSA', path: '/category/dsa' },
  { name: 'Practice Problems', path: '/practice' },
  { name: 'Python', path: '/category/python' },
  { name: 'Java', path: '/category/java' },
  { name: 'JavaScript', path: '/category/javascript' },
  { name: 'Web Dev', path: '/category/web-dev' },
  { name: 'Machine Learning', path: '/category/ml' },
  { name: 'Data Science', path: '/category/data-science' },
  { name: 'SQL', path: '/category/sql' },
  { name: 'DevOps', path: '/category/devops' }
];

const CategoryNav = () => {
  const location = useLocation();

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex overflow-x-auto scrollbar-hide py-3 space-x-6">
          {topicNav.map((topic) => (
            <Link
              key={topic.path}
              to={topic.path}
              className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-green-600 ${
                location.pathname === topic.path
                  ? 'text-green-600 border-b-2 border-green-600 pb-3'
                  : 'text-gray-700 pb-3'
              }`}
            >
              {topic.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryNav;