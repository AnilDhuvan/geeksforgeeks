import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Bell, Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
    window.location.reload();
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">GF</span>
            </div>
            <span className="text-xl font-bold text-gray-900 hidden sm:block">GeeksForGeeks</span>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border-gray-300 focus:border-green-500 focus:ring-green-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </form>

          <div className="flex items-center space-x-4">
            <nav className="hidden lg:flex items-center space-x-6">
              <Link to="/tutorials" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Tutorials
              </Link>
              <Link to="/courses" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Courses
              </Link>
              <Link to="/practice" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Practice
              </Link>
            </nav>

            <div className="hidden md:flex items-center space-x-3">
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link to="/admin/dashboard">
                      <Button variant="outline" size="sm">
                        <LayoutDashboard className="w-4 h-4 mr-2" />
                        Dashboard
                      </Button>
                    </Link>
                  )}
                  <button className="relative p-2 text-gray-600 hover:text-green-600 transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  </button>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{user.name}</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="text-red-600 hover:text-red-700"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <Link to="/signin">
                  <Button className="bg-gray-900 hover:bg-gray-800 text-white">
                    Sign In
                  </Button>
                </Link>
              )}
            </div>

            <button
              className="md:hidden p-2 text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="px-4 py-4 space-y-3">
            <Link to="/tutorials" className="block py-2 text-gray-700 hover:text-green-600 font-medium">
              Tutorials
            </Link>
            <Link to="/courses" className="block py-2 text-gray-700 hover:text-green-600 font-medium">
              Courses
            </Link>
            <Link to="/practice" className="block py-2 text-gray-700 hover:text-green-600 font-medium">
              Practice
            </Link>
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/admin/dashboard" className="block py-2 text-gray-700 hover:text-green-600 font-medium">
                    Dashboard
                  </Link>
                )}
                <button onClick={handleLogout} className="w-full text-left py-2 text-red-600 hover:text-red-700 font-medium">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/signin">
                <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white mt-4">
                  Sign In
                </Button>
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;