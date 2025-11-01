import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';
import { PlusCircle, Edit, Trash2, Eye, FileText, Users, BarChart3 } from 'lucide-react';
import { categories } from '../mockData';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [articles, setArticles] = useState([]);
  const [showArticleForm, setShowArticleForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'dsa',
    excerpt: '',
    content: ''
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData || userData.role !== 'admin') {
      toast.error('Access denied. Admin only.');
      navigate('/signin');
      return;
    }
    setUser(userData);

    // Load articles from localStorage
    const savedArticles = JSON.parse(localStorage.getItem('articles') || '[]');
    setArticles(savedArticles);
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const categoryData = categories.find(c => c.slug === formData.category);
    const newArticle = {
      id: editingArticle ? editingArticle.id : Date.now(),
      ...formData,
      categoryName: categoryData.name,
      author: user.name,
      publishedDate: new Date().toISOString().split('T')[0],
      views: editingArticle ? editingArticle.views : 0,
      readTime: Math.ceil(formData.content.split(' ').length / 200),
      slug: formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    };

    let updatedArticles;
    if (editingArticle) {
      updatedArticles = articles.map(a => a.id === editingArticle.id ? newArticle : a);
      toast.success('Article updated successfully!');
    } else {
      updatedArticles = [...articles, newArticle];
      toast.success('Article created successfully!');
    }

    localStorage.setItem('articles', JSON.stringify(updatedArticles));
    setArticles(updatedArticles);
    setShowArticleForm(false);
    setEditingArticle(null);
    setFormData({ title: '', category: 'dsa', excerpt: '', content: '' });
  };

  const handleEdit = (article) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      category: article.category,
      excerpt: article.excerpt,
      content: article.content
    });
    setShowArticleForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      const updatedArticles = articles.filter(a => a.id !== id);
      localStorage.setItem('articles', JSON.stringify(updatedArticles));
      setArticles(updatedArticles);
      toast.success('Article deleted successfully!');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    toast.success('Logged out successfully!');
    navigate('/signin');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-center" />
      
      {/* Admin Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, {user.name}!</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => navigate('/')}>View Site</Button>
              <Button variant="outline" onClick={handleLogout}>Logout</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 px-4 font-medium transition-colors ${
              activeTab === 'overview'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <BarChart3 className="w-5 h-5 inline mr-2" />
            Overview
          </button>
          <button
            onClick={() => setActiveTab('articles')}
            className={`pb-4 px-4 font-medium transition-colors ${
              activeTab === 'articles'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <FileText className="w-5 h-5 inline mr-2" />
            Articles
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Articles</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{articles.length}</p>
                </div>
                <FileText className="w-12 h-12 text-green-600" />
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Views</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {articles.reduce((sum, a) => sum + a.views, 0).toLocaleString()}
                  </p>
                </div>
                <Eye className="w-12 h-12 text-blue-600" />
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Categories</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{categories.length}</p>
                </div>
                <Users className="w-12 h-12 text-purple-600" />
              </div>
            </Card>
          </div>
        )}

        {/* Articles Tab */}
        {activeTab === 'articles' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Manage Articles</h2>
              <Button
                onClick={() => {
                  setShowArticleForm(true);
                  setEditingArticle(null);
                  setFormData({ title: '', category: 'dsa', excerpt: '', content: '' });
                }}
                className="bg-green-600 hover:bg-green-700"
              >
                <PlusCircle className="w-5 h-5 mr-2" />
                Create Article
              </Button>
            </div>

            {/* Article Form */}
            {showArticleForm && (
              <Card className="p-6 mb-6">
                <h3 className="text-lg font-bold mb-4">
                  {editingArticle ? 'Edit Article' : 'Create New Article'}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title
                    </label>
                    <Input
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="Enter article title"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    >
                      {categories.map(cat => (
                        <option key={cat.slug} value={cat.slug}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Excerpt
                    </label>
                    <Textarea
                      name="excerpt"
                      value={formData.excerpt}
                      onChange={handleInputChange}
                      placeholder="Brief description of the article"
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content (Markdown supported)
                    </label>
                    <Textarea
                      name="content"
                      value={formData.content}
                      onChange={handleInputChange}
                      placeholder="Write your article content here (supports markdown)..."
                      rows={15}
                      required
                    />
                  </div>

                  <div className="flex space-x-4">
                    <Button type="submit" className="bg-green-600 hover:bg-green-700">
                      {editingArticle ? 'Update' : 'Create'} Article
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setShowArticleForm(false);
                        setEditingArticle(null);
                        setFormData({ title: '', category: 'dsa', excerpt: '', content: '' });
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </Card>
            )}

            {/* Articles List */}
            <div className="space-y-4">
              {articles.length === 0 ? (
                <Card className="p-12 text-center">
                  <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No articles yet. Create your first article!</p>
                </Card>
              ) : (
                articles.map(article => (
                  <Card key={article.id} className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{article.title}</h3>
                        <p className="text-gray-600 mb-3">{article.excerpt}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
                            {article.categoryName}
                          </span>
                          <span>{article.views} views</span>
                          <span>{article.readTime} min read</span>
                          <span>{article.publishedDate}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(article)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(article.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;