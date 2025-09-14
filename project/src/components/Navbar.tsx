import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, ShoppingCart, User, LogOut, Settings, Home, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';

const Navbar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cart } = useCourses();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 animate-fadeIn">
          <div className="flex items-center space-x-8">
            <Link to={isAdmin ? "/admin" : "/dashboard"} className="flex items-center space-x-2 group">
              <div className="relative">
                <BookOpen className="h-8 w-8 text-blue-600 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                <div className="absolute inset-0 bg-blue-600 rounded-full opacity-20 scale-0 group-hover:scale-150 transition-transform duration-300"></div>
              </div>
              <span className="text-xl font-bold gradient-text">EduPortal</span>
            </Link>
            
            <div className="hidden md:flex space-x-6">
              {isAdmin ? (
                <>
                  <Link 
                    to="/admin" 
                    className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 ${
                      location.pathname === '/admin' 
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50 hover:shadow-md'
                    }`}
                  >
                    <Settings className="h-4 w-4 transition-transform duration-300 hover:rotate-90" />
                    <span>Admin Panel</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link 
                    to="/dashboard" 
                    className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 ${
                      location.pathname === '/dashboard' 
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50 hover:shadow-md'
                    }`}
                  >
                    <Home className="h-4 w-4" />
                    <span>Home</span>
                  </Link>
                  <Link 
                    to="/my-courses" 
                    className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 ${
                      location.pathname === '/my-courses' 
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50 hover:shadow-md'
                    }`}
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>My Courses</span>
                  </Link>
                  <Link 
                    to="/certificates" 
                    className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 ${
                      location.pathname === '/certificates' 
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg' 
                        : 'text-gray-600 hover:text-yellow-600 hover:bg-yellow-50 hover:shadow-md'
                    }`}
                  >
                    <Award className="h-4 w-4 transition-transform duration-300 hover:rotate-12" />
                    <span>Certificates</span>
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {!isAdmin && (
              <Link 
                to="/cart" 
                className="relative p-2 text-gray-600 hover:text-blue-600 transition-all duration-300 hover:scale-110 group"
              >
                <ShoppingCart className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-bounce-custom shadow-lg">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            )}

            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 bg-gray-50 rounded-full px-3 py-2 transition-all duration-300 hover:bg-gray-100 hover:shadow-md">
                <div className="relative">
                  <User className="h-5 w-5 text-gray-600" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse-custom"></div>
                </div>
                <span className="text-sm font-medium text-gray-700">{user.name}</span>
                <span className="text-xs bg-gradient-to-r from-blue-500 to-purple-500 text-white px-2 py-1 rounded-full shadow-sm">
                  {user.role}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md group"
              >
                <LogOut className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;