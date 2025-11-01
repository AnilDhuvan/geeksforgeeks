import React from 'react';
import { GraduationCap, Clock, Award } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { courses } from '../mockData';

const Courses = () => {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-orange-500 to-red-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-3 mb-4">
            <GraduationCap className="w-10 h-10 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Courses
            </h1>
          </div>
          <p className="text-white/90 text-lg">
            Structured learning paths to master programming and technology
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="bg-gradient-to-br from-green-500 to-cyan-600 h-40 rounded-lg mb-4 flex items-center justify-center">
                <Award className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{course.name}</h3>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <span className="font-bold text-green-600">{course.price}</span>
              </div>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                Enroll Now
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;