import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Calendar, Award } from 'lucide-react';
import { useCourses } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';

const MyCourses: React.FC = () => {
  const { getUserPurchases } = useCourses();
  const { user } = useAuth();
  const navigate = useNavigate();

  const userPurchases = user ? getUserPurchases(user.id) : [];
  const enrolledCourses = userPurchases.map(purchase => purchase.course);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-4xl font-bold gradient-text mb-2">My Courses</h1>
          <p className="text-gray-600 text-lg">
            Continue learning with your enrolled courses
          </p>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 stagger-animation">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 card-hover border border-white/20 group">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-6 w-6 text-blue-600 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Enrolled Courses</p>
                <p className="text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform duration-300">{enrolledCourses.length}</p>
              </div>
            </div>
            <div className="mt-4 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 card-hover border border-white/20 group">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                <Calendar className="h-6 w-6 text-green-600 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Hours Learned</p>
                <p className="text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform duration-300">
                  {enrolledCourses.length * 8}h
                </p>
              </div>
            </div>
            <div className="mt-4 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 card-hover border border-white/20 group">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                <Award className="h-6 w-6 text-purple-600 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Certificates</p>
                <p className="text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform duration-300">{enrolledCourses.length}</p>
              </div>
            </div>
            <div className="mt-4 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </div>
        </div>

        {/* Enrolled Courses */}
        {enrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {enrolledCourses.map((course) => (
              <div key={course.id} className="relative group bg-white rounded-xl shadow-md card-hover overflow-hidden animate-scaleIn">
                <div className="relative">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                    {course.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {course.description}
                  </p>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium text-gray-800">Instructor:</span> <span className="text-blue-600 font-medium">{course.instructor}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => navigate(`/course/${course.id}`)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-medium button-glow hover:shadow-lg transform hover:scale-105"
                  >
                    Continue Learning
                  </button>
                </div>

                <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-3 py-1 rounded-full shadow-lg animate-bounce-custom">
                  Enrolled
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/20 animate-fadeIn">
            <div className="relative inline-block mb-8">
              <BookOpen className="h-24 w-24 text-gray-400 mx-auto floating" />
              <div className="absolute inset-0 bg-gray-400 rounded-full opacity-10 scale-0 animate-ping"></div>
            </div>
            <h2 className="text-3xl font-bold gradient-text mb-4">No courses enrolled yet</h2>
            <p className="text-gray-600 mb-6">
              Start your learning journey by enrolling in courses.
            </p>
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105"
            >
              Browse Courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;