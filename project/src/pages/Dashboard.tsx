import React from 'react';
import { BookOpen, Users, TrendingUp, Star } from 'lucide-react';
import { useCourses } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';
import CourseCard from '../components/CourseCard';

const Dashboard: React.FC = () => {
  const { courses, getUserPurchases } = useCourses();
  const { user } = useAuth();

  const userPurchases = user ? getUserPurchases(user.id) : [];
  const enrolledCourses = userPurchases.map(purchase => purchase.course);

  const stats = [
    {
      name: 'Available Courses',
      value: courses.length,
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: 'Enrolled Courses',
      value: enrolledCourses.length,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      name: 'Total Students',
      value: courses.reduce((sum, course) => sum + course.enrollmentCount, 0),
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      name: 'Average Rating',
      value: courses.length > 0 ? (courses.reduce((sum, course) => sum + course.rating, 0) / courses.length).toFixed(1) : '0',
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    }
  ];

  const featuredCourses = courses.slice(0, 6);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-4xl font-bold gradient-text mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 text-lg">
            Discover new courses and continue your learning journey
          </p>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 stagger-animation">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.name} className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 card-hover border border-white/20 group">
                <div className="flex items-center">
                  <div className={`${stat.bgColor} p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-6 w-6 ${stat.color} group-hover:rotate-12 transition-transform duration-300`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">{stat.name}</p>
                    <p className="text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform duration-300">{stat.value}</p>
                  </div>
                </div>
                <div className="mt-4 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
              </div>
            );
          })}
        </div>

        {/* Enrolled Courses */}
        {enrolledCourses.length > 0 && (
          <div className="mb-12 animate-fadeIn">
            <div className="flex items-center space-x-3 mb-6">
              <h2 className="text-3xl font-bold text-gray-900">My Enrolled Courses</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-blue-500 to-transparent"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        )}

        {/* Featured Courses */}
        <div className="animate-fadeIn">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <h2 className="text-3xl font-bold text-gray-900">Featured Courses</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-purple-500 to-transparent"></div>
            </div>
            <span className="text-sm text-gray-600 bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full">Discover popular courses</span>
          </div>
          
          {featuredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/20">
              <div className="relative inline-block mb-6">
                <BookOpen className="h-20 w-20 text-gray-400 mx-auto floating" />
                <div className="absolute inset-0 bg-gray-400 rounded-full opacity-10 scale-0 animate-ping"></div>
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No courses available</h3>
              <p className="text-gray-600">Check back later for new courses.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;