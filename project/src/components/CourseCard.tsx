import React from 'react';
import { Clock, Users, Star, ShoppingCart } from 'lucide-react';
import { Course } from '../types';
import { useCourses } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';

interface CourseCardProps {
  course: Course;
  onEdit?: (course: Course) => void;
  onDelete?: (courseId: string) => void;
  showActions?: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ 
  course, 
  onEdit, 
  onDelete, 
  showActions = false 
}) => {
  const { addToCart, getUserPurchases } = useCourses();
  const { user, isAdmin } = useAuth();

  const userPurchases = user ? getUserPurchases(user.id) : [];
  const isPurchased = userPurchases.some(purchase => purchase.courseId === course.id);

  const handleAddToCart = () => {
    addToCart(course);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md card-hover overflow-hidden group animate-scaleIn">
      <div className="relative">
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm shadow-lg animate-slideInLeft ${getLevelColor(course.level)}`}>
            {course.level}
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-lg animate-slideInRight">
          <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">${course.price}</span>
        </div>
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
          </div>
        </div>
      </div>

      <div className="p-6 relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
        
        <div className="mb-2">
          <span className="text-xs bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold uppercase tracking-wide animate-slideInLeft">
            {course.category}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
          {course.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {course.description}
        </p>

        <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4 stagger-animation">
          <div className="flex items-center space-x-1 hover:text-blue-600 transition-colors duration-300">
            <Clock className="h-4 w-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center space-x-1 hover:text-green-600 transition-colors duration-300">
            <Users className="h-4 w-4" />
            <span>{course.enrollmentCount}</span>
          </div>
          <div className="flex items-center space-x-1 hover:text-yellow-600 transition-colors duration-300">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>{course.rating}</span>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600">
            <span className="font-medium text-gray-800">Instructor:</span> <span className="text-blue-600 font-medium">{course.instructor}</span>
          </p>
        </div>

        {showActions && isAdmin && (
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit?.(course)}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 text-sm font-medium button-glow hover:shadow-lg transform hover:scale-105"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete?.(course.id)}
              className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-300 text-sm font-medium button-glow hover:shadow-lg transform hover:scale-105"
            >
              Delete
            </button>
          </div>
        )}

        {!isAdmin && (
          <div className="flex items-center justify-between">
            {isPurchased ? (
              <div className="flex items-center space-x-2 text-green-600 font-medium animate-slideInLeft">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse-custom"></div>
                <span>✓ Enrolled</span>
              </div>
            ) : (
              <button
                onClick={handleAddToCart}
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 text-sm font-medium button-glow hover:shadow-lg transform hover:scale-105 group"
              >
                <ShoppingCart className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                <span>Add to Cart</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCard;