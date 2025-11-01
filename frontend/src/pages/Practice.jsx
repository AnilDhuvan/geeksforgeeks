import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Code, Award } from 'lucide-react';
import { practiceProblems } from '../mockData';

const Practice = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  const filteredProblems = selectedDifficulty === 'All'
    ? practiceProblems
    : practiceProblems.filter(p => p.difficulty === selectedDifficulty);

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Easy': return 'text-green-600 bg-green-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'Hard': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-purple-500 to-indigo-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-3 mb-4">
            <Code className="w-10 h-10 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Practice Problems
            </h1>
          </div>
          <p className="text-white/90 text-lg">
            Sharpen your coding skills with our curated collection of problems
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-3 mb-8">
          {difficulties.map((diff) => (
            <Button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              variant={selectedDifficulty === diff ? 'default' : 'outline'}
              className={selectedDifficulty === diff ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              {diff}
            </Button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredProblems.map((problem, index) => (
            <Card key={problem.id} className="p-6 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                    <span className="text-gray-500 font-mono text-sm">#{index + 1}</span>
                    <h3 className="text-xl font-bold text-gray-900">{problem.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{problem.description}</p>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">
                      Category: <span className="font-semibold text-gray-700">{problem.category}</span>
                    </span>
                  </div>
                </div>
                <Button className="bg-green-600 hover:bg-green-700 ml-4">
                  Solve
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredProblems.length === 0 && (
          <div className="text-center py-20">
            <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No problems found for this difficulty level.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Practice;