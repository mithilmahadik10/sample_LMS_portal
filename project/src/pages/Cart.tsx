import React from 'react';
import { ShoppingCart, Plus, Minus, Trash2, CreditCard } from 'lucide-react';
import { useCourses } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Cart: React.FC = () => {
  const { cart, removeFromCart, clearCart, purchaseCourses } = useCourses();
  const { user } = useAuth();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + (item.course.price * item.quantity), 0);

  const handlePurchase = () => {
    if (user && cart.length > 0) {
      purchaseCourses(user.id);
      alert('Purchase successful! Check your enrolled courses.');
      navigate('/my-courses');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-20 animate-fadeIn">
            <div className="relative inline-block mb-8">
              <ShoppingCart className="h-24 w-24 text-gray-400 mx-auto floating" />
              <div className="absolute inset-0 bg-gray-400 rounded-full opacity-10 scale-0 animate-ping"></div>
            </div>
            <h2 className="text-3xl font-bold gradient-text mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Browse our courses and add them to your cart.</p>
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105"
            >
              Browse Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8 animate-fadeIn">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Shopping Cart</h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          </div>
          <button
            onClick={clearCart}
            className="flex items-center space-x-2 text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 group"
          >
            <Trash2 className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
            <span>Clear Cart</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4 stagger-animation">
            {cart.map((item) => (
              <div key={item.courseId} className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 card-hover border border-white/20 group">
                <div className="flex items-center space-x-4">
                  <img
                    src={item.course.image}
                    alt={item.course.title}
                    className="w-20 h-20 object-cover rounded-lg transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                      {item.course.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      by {item.course.instructor}
                    </p>
                    <p className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold text-lg">
                      ${item.course.price}
                    </p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded-full">Qty: {item.quantity}</span>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.courseId)}
                      className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all duration-300 hover:scale-110 group"
                    >
                      <Trash2 className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 sticky top-8 border border-white/20 animate-scaleIn">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div key={item.courseId} className="flex justify-between text-sm">
                    <span className="text-gray-600 truncate pr-2">
                      {item.course.title}
                    </span>
                    <span className="font-medium text-blue-600">
                      ${(item.course.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handlePurchase}
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-medium button-glow hover:shadow-lg transform hover:scale-105 group"
              >
                <CreditCard className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                <span>Purchase Courses</span>
              </button>

              <div className="mt-6 text-xs text-gray-500 text-center bg-gray-50/50 backdrop-blur-sm rounded-lg p-3">
                <p>Secure checkout • 30-day money back guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;