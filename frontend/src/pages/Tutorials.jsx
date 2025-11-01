import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { Card } from '../components/ui/card';
import { categories, articles } from '../mockData';

const Tutorials = () => {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-blue-500 to-cyan-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="w-10 h-10 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Tutorials
            </h1>
          </div>
          <p className="text-white/90 text-lg">
            Browse comprehensive tutorials across all programming topics
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {categories.map((category) => {
          const categoryArticles = articles.filter(a => a.category === category.slug).slice(0, 3);
          
          if (categoryArticles.length === 0) return null;

          return (
            <div key={category.id} className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className={`text-2xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.name}
                </h2>
                <Link
                  to={`/category/${category.slug}`}
                  className="flex items-center space-x-1 text-green-600 hover:text-green-700 font-medium"
                >
                  <span>View all</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {categoryArticles.map((article) => (
                  <Link key={article.id} to={`/article/${article.slug}`}>
                    <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-3">{article.excerpt}</p>
                      <div className="mt-4 text-sm text-gray-500">
                        {article.readTime} min read
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Tutorials;