import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { categories, articles, courses } from '../mockData';

const Home = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-green-50 to-cyan-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Hello, What Do You Want To Learn?
          </h1>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Data Structures, Python, Java..."
                className="w-full px-6 py-4 rounded-full border-2 border-gray-200 focus:border-green-500 focus:outline-none text-lg"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 text-white p-3 rounded-full hover:bg-green-700 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {courses.slice(0, 3).map((course) => (
              <button
                key={course.id}
                className="px-6 py-2 bg-white rounded-full border border-gray-300 hover:border-green-500 hover:shadow-md transition-all text-sm font-medium"
              >
                {course.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Explore</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="group"
              >
                <Card className={`p-8 bg-gradient-to-br ${category.color} text-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
                  <h3 className="text-2xl font-bold mb-4">{category.name}</h3>
                  <Button
                    variant="outline"
                    className="bg-white/20 border-white/40 text-white hover:bg-white/30 backdrop-blur-sm"
                  >
                    View more <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;