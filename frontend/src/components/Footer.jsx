import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-green-400 transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-green-400 transition-colors">Careers</Link></li>
              <li><Link to="/privacy" className="hover:text-green-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-green-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Learn</h3>
            <ul className="space-y-2">
              <li><Link to="/tutorials" className="hover:text-green-400 transition-colors">Tutorials</Link></li>
              <li><Link to="/courses" className="hover:text-green-400 transition-colors">Courses</Link></li>
              <li><Link to="/practice" className="hover:text-green-400 transition-colors">Practice</Link></li>
              <li><Link to="/contests" className="hover:text-green-400 transition-colors">Contests</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Languages</h3>
            <ul className="space-y-2">
              <li><Link to="/category/python" className="hover:text-green-400 transition-colors">Python</Link></li>
              <li><Link to="/category/java" className="hover:text-green-400 transition-colors">Java</Link></li>
              <li><Link to="/category/javascript" className="hover:text-green-400 transition-colors">JavaScript</Link></li>
              <li><Link to="/category/cpp" className="hover:text-green-400 transition-colors">C++</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-green-400 transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
            <p className="mt-6 text-sm">© 2025 GeeksForGeeks Clone. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;