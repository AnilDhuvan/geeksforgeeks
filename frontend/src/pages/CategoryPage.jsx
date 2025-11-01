import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Eye } from 'lucide-react';
import { Card } from '../components/ui/card';
import { categories, articles as mockArticles } from '../mockData';

const CategoryPage = () => {
  const { slug } = useParams();
  const [articles, setArticles] = useState([]);
  const category = categories.find(c => c.slug === slug);

  useEffect(() => {
    // Combine mock articles with localStorage articles
    const savedArticles = JSON.parse(localStorage.getItem('articles') || '[]');
    const allArticles = [...mockArticles, ...savedArticles];
    setArticles(allArticles);
  }, []);

  const categoryArticles = articles.filter(a => a.category === slug);

  if (!category) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Category not found</div>;
  }

  return (
    <div className="min-h-screen">
      <div className={`bg-gradient-to-br ${category.color} py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {category.name}
          </h1>
          <p className="text-white/90 text-lg">
            Master {category.name} with comprehensive tutorials and practical examples
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">All Tutorials</h2>
          <p className="text-gray-600">
            {categoryArticles.length} articles available
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryArticles.map((article) => (
            <Link key={article.id} to={`/article/${article.slug}`}>
              <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime} min</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{article.views.toLocaleString()}</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {categoryArticles.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No articles available yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;