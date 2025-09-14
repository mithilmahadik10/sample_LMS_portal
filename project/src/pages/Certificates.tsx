import React from 'react';
import { Award, Calendar, Download, ExternalLink } from 'lucide-react';
import { useCourses } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';

const Certificates: React.FC = () => {
  const { courses, getUserPurchases, getStudentProgress } = useCourses();
  const { user } = useAuth();

  if (!user) return null;

  const userPurchases = getUserPurchases(user.id);
  const completedCourses = userPurchases.filter(purchase => {
    const progress = getStudentProgress(user.id, purchase.courseId);
    return progress?.certificateIssued;
  });

  const handleDownloadCertificate = (courseName: string, completionDate: string) => {
    // In a real application, this would generate and download a PDF certificate
    alert(`Certificate for "${courseName}" would be downloaded here. Completion Date: ${completionDate}`);
  };

  const handleViewCertificate = (courseName: string) => {
    // In a real application, this would open the certificate in a new window
    alert(`Certificate for "${courseName}" would be displayed in a new window.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-4xl font-bold gradient-text mb-2">My Certificates</h1>
          <p className="text-gray-600 text-lg">
            View and download your course completion certificates
          </p>
          <div className="mt-4 w-32 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"></div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 stagger-animation">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 card-hover border border-white/20 group">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                <Award className="h-6 w-6 text-yellow-600 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Total Certificates</p>
                <p className="text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform duration-300">{completedCourses.length}</p>
              </div>
            </div>
            <div className="mt-4 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 card-hover border border-white/20 group">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                <Calendar className="h-6 w-6 text-green-600 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">This Month</p>
                <p className="text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform duration-300">
                  {completedCourses.filter(course => {
                    const progress = getStudentProgress(user.id, course.courseId);
                    if (!progress?.completionDate) return false;
                    const completionDate = new Date(progress.completionDate);
                    const now = new Date();
                    return completionDate.getMonth() === now.getMonth() && completionDate.getFullYear() === now.getFullYear();
                  }).length}
                </p>
              </div>
            </div>
            <div className="mt-4 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 card-hover border border-white/20 group">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                <Download className="h-6 w-6 text-purple-600 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">Available Downloads</p>
                <p className="text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform duration-300">{completedCourses.length}</p>
              </div>
            </div>
            <div className="mt-4 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </div>
        </div>

        {/* Certificates Grid */}
        {completedCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {completedCourses.map((purchase) => {
              const progress = getStudentProgress(user.id, purchase.courseId);
              const completionDate = progress?.completionDate ? new Date(progress.completionDate).toLocaleDateString() : 'N/A';
              
              return (
                <div key={purchase.id} className="bg-white rounded-xl shadow-lg card-hover overflow-hidden group animate-scaleIn border-2 border-yellow-200">
                  {/* Certificate Header */}
                  <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 p-6 text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 backdrop-blur-sm"></div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <Award className="h-8 w-8 text-white animate-bounce-custom" />
                        <span className="text-sm bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                          Certificate
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 line-clamp-2">
                        {purchase.course.title}
                      </h3>
                      <p className="text-yellow-100 text-sm">
                        Completed by {user.name}
                      </p>
                    </div>
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full animate-pulse-custom"></div>
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full floating"></div>
                  </div>

                  {/* Certificate Body */}
                  <div className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <Calendar className="h-4 w-4 text-blue-500" />
                        <span>Completed on {completionDate}</span>
                      </div>
                      
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <Award className="h-4 w-4 text-green-500" />
                        <span>Instructor: {purchase.course.instructor}</span>
                      </div>

                      {progress?.testScore && (
                        <div className="bg-green-50 rounded-lg p-3">
                          <p className="text-sm text-green-800">
                            <span className="font-semibold">Test Score:</span> {Math.round(progress.testScore)}%
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3 mt-6">
                      <button
                        onClick={() => handleViewCertificate(purchase.course.title)}
                        className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105 group text-sm"
                      >
                        <ExternalLink className="h-4 w-4 group-hover:rotate-12 transition-transform duration-300" />
                        <span>View</span>
                      </button>
                      
                      <button
                        onClick={() => handleDownloadCertificate(purchase.course.title, completionDate)}
                        className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-4 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105 group text-sm"
                      >
                        <Download className="h-4 w-4 group-hover:translate-y-1 transition-transform duration-300" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>

                  {/* Certificate Badge */}
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs px-3 py-1 rounded-full shadow-lg animate-bounce-custom">
                    Certified
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/20 animate-fadeIn">
            <div className="relative inline-block mb-8">
              <Award className="h-24 w-24 text-gray-400 mx-auto floating" />
              <div className="absolute inset-0 bg-gray-400 rounded-full opacity-10 scale-0 animate-ping"></div>
            </div>
            <h2 className="text-3xl font-bold gradient-text mb-4">No certificates yet</h2>
            <p className="text-gray-600 mb-6">
              Complete courses and pass tests to earn certificates.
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

export default Certificates;