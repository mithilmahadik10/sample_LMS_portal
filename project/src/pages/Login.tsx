import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(email, password);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Login failed');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20 animate-bounce-custom"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-indigo-400 to-pink-500 rounded-full opacity-20 floating"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full opacity-10 animate-pulse-custom"></div>
      </div>
      
      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center animate-fadeIn">
          <div className="flex justify-center">
            <div className="relative">
              <BookOpen className="h-16 w-16 text-blue-600 animate-bounce-custom" />
              <div className="absolute inset-0 bg-blue-600 rounded-full opacity-20 scale-0 animate-ping"></div>
            </div>
          </div>
          <h2 className="mt-6 text-4xl font-extrabold gradient-text animate-slideInLeft">
            Welcome back to EduPortal
          </h2>
          <p className="mt-2 text-base text-gray-600 animate-slideInRight">
            Sign in to your account to continue learning
          </p>
        </div>

        <div className="glass-effect py-8 px-6 shadow-2xl rounded-2xl backdrop-blur-lg border border-white/20 animate-scaleIn">
          {error && (
            <div className="mb-4 bg-red-50/80 backdrop-blur-sm border border-red-200 rounded-lg p-4 animate-slideInLeft">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-red-400 animate-bounce-custom" />
                <div className="ml-3">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              </div>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-800 animate-slideInLeft">
                Email address
              </label>
              <div className="mt-1 relative animate-slideInRight">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400 transition-colors duration-300" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-800 animate-slideInLeft">
                Password
              </label>
              <div className="mt-1 relative animate-slideInRight">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400 transition-colors duration-300" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105 animate-scaleIn"
              >
                {loading ? (
                  <span className="loading-dots">Signing in</span>
                ) : (
                  'Sign in'
                )}
              </button>
            </div>

            <div className="text-center">
              <span className="text-sm text-gray-700 animate-fadeIn">
                Don't have an account?{' '}
                <Link to="/register" className="font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                  Sign up
                </Link>
              </span>
            </div>
          </form>

          <div className="mt-6 border-t border-white/20 pt-6 animate-fadeIn">
            <div className="text-xs text-gray-600 space-y-2 bg-white/30 backdrop-blur-sm rounded-lg p-3">
              <p><strong className="text-gray-800">Demo Accounts:</strong></p>
              <p>Admin: admin@lms.com / admin123</p>
              <p>Client: client@lms.com / client123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;