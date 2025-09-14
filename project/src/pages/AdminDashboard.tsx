import React, { useState } from 'react';
import { Plus, BookOpen, Users, TrendingUp, DollarSign, Video, FileText, Award, Eye, Edit, Trash2 } from 'lucide-react';
import { useCourses } from '../context/CourseContext';
import CourseCard from '../components/CourseCard';
import { Course, Lecture, Test, Question } from '../types';

const AdminDashboard: React.FC = () => {
  const { courses, addCourse, updateCourse, deleteCourse, purchases, addLectureToCourse, updateLecture, deleteLecture, addTestToCourse, getAllEnrolledStudents, issueCertificate } = useCourses();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showLectureForm, setShowLectureForm] = useState(false);
  const [showTestForm, setShowTestForm] = useState(false);
  const [showStudents, setShowStudents] = useState(false);
  const [editingLecture, setEditingLecture] = useState<Lecture | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    instructor: '',
    price: '',
    duration: '',
    level: 'Beginner' as 'Beginner' | 'Intermediate' | 'Advanced',
    image: '',
    category: ''
  });

  const [lectureData, setLectureData] = useState({
    title: '',
    description: '',
    videoUrl: '',
    duration: '',
    order: 1
  });

  const [testData, setTestData] = useState({
    title: '',
    passingScore: 70,
    questions: [
      {
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0
      }
    ]
  });

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      instructor: '',
      price: '',
      duration: '',
      level: 'Beginner',
      image: '',
      category: ''
    });
    setShowAddForm(false);
    setEditingCourse(null);
    setSelectedCourse(null);
  };

  const resetLectureForm = () => {
    setLectureData({
      title: '',
      description: '',
      videoUrl: '',
      duration: '',
      order: 1
    });
    setShowLectureForm(false);
    setEditingLecture(null);
  };

  const resetTestForm = () => {
    setTestData({
      title: '',
      passingScore: 70,
      questions: [
        {
          question: '',
          options: ['', '', '', ''],
          correctAnswer: 0
        }
      ]
    });
    setShowTestForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const courseData = {
      ...formData,
      price: parseFloat(formData.price),
      image: formData.image || 'https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?auto=compress&cs=tinysrgb&w=500'
    };

    if (editingCourse) {
      updateCourse(editingCourse.id, courseData);
    } else {
      addCourse(courseData);
    }

    resetForm();
  };

  const handleLectureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCourse) return;

    const lecturePayload = {
      ...lectureData,
      duration: parseInt(lectureData.duration)
    };

    if (editingLecture) {
      updateLecture(selectedCourse.id, editingLecture.id, lecturePayload);
    } else {
      addLectureToCourse(selectedCourse.id, lecturePayload);
    }

    resetLectureForm();
  };

  const handleTestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCourse) return;

    const test: Test = {
      id: Date.now().toString(),
      ...testData
    };

    addTestToCourse(selectedCourse.id, test);
    resetTestForm();
  };

  const handleEdit = (course: Course) => {
    setFormData({
      title: course.title,
      description: course.description,
      instructor: course.instructor,
      price: course.price.toString(),
      duration: course.duration,
      level: course.level,
      image: course.image,
      category: course.category
    });
    setEditingCourse(course);
    setShowAddForm(true);
  };

  const handleDelete = (courseId: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      deleteCourse(courseId);
    }
  };

  const handleEditLecture = (lecture: Lecture) => {
    setLectureData({
      title: lecture.title,
      description: lecture.description,
      videoUrl: lecture.videoUrl,
      duration: lecture.duration.toString(),
      order: lecture.order
    });
    setEditingLecture(lecture);
    setShowLectureForm(true);
  };

  const handleDeleteLecture = (lectureId: string) => {
    if (selectedCourse && confirm('Are you sure you want to delete this lecture?')) {
      deleteLecture(selectedCourse.id, lectureId);
    }
  };

  const addQuestion = () => {
    setTestData(prev => ({
      ...prev,
      questions: [...prev.questions, {
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0
      }]
    }));
  };

  const updateQuestion = (index: number, field: string, value: any) => {
    setTestData(prev => ({
      ...prev,
      questions: prev.questions.map((q, i) => 
        i === index ? { ...q, [field]: value } : q
      )
    }));
  };

  const updateQuestionOption = (questionIndex: number, optionIndex: number, value: string) => {
    setTestData(prev => ({
      ...prev,
      questions: prev.questions.map((q, i) => 
        i === questionIndex 
          ? { ...q, options: q.options.map((opt, j) => j === optionIndex ? value : opt) }
          : q
      )
    }));
  };

  const removeQuestion = (index: number) => {
    if (testData.questions.length > 1) {
      setTestData(prev => ({
        ...prev,
        questions: prev.questions.filter((_, i) => i !== index)
      }));
    }
  };

  const totalRevenue = purchases.reduce((sum, purchase) => sum + purchase.amount, 0);
  const totalEnrollments = courses.reduce((sum, course) => sum + course.enrollmentCount, 0);
  const enrolledStudents = getAllEnrolledStudents();

  const stats = [
    {
      name: 'Total Courses',
      value: courses.length,
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: 'Total Enrollments',
      value: totalEnrollments,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      name: 'Total Revenue',
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      name: 'Average Rating',
      value: courses.length > 0 ? (courses.reduce((sum, course) => sum + course.rating, 0) / courses.length).toFixed(1) : '0',
      icon: TrendingUp,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 animate-fadeIn">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Admin Dashboard</h1>
            <p className="text-gray-600 text-lg">Manage courses and monitor platform performance</p>
            <div className="mt-4 w-32 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={() => setShowStudents(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105 group"
            >
              <Users className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
              <span>View Students</span>
            </button>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105 group"
            >
              <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
              <span>Add Course</span>
            </button>
          </div>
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

        {/* Add/Edit Course Form */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20 animate-scaleIn">
              <div className="p-6">
                <h2 className="text-3xl font-bold gradient-text mb-6">
                  {editingCourse ? 'Edit Course' : 'Add New Course'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Course Title
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Instructor
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.instructor}
                        onChange={(e) => setFormData({...formData, instructor: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">
                      Description
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Price ($)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Duration
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., 8 weeks"
                        value={formData.duration}
                        onChange={(e) => setFormData({...formData, duration: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Level
                      </label>
                      <select
                        value={formData.level}
                        onChange={(e) => setFormData({...formData, level: e.target.value as any})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Category
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Image URL (optional)
                      </label>
                      <input
                        type="url"
                        value={formData.image}
                        onChange={(e) => setFormData({...formData, image: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all duration-300 hover:scale-105"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105"
                    >
                      {editingCourse ? 'Update Course' : 'Add Course'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Students Modal */}
        {showStudents && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-white/20 animate-scaleIn">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold gradient-text">Enrolled Students</h2>
                  <button
                    onClick={() => setShowStudents(false)}
                    className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-all duration-300"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Student</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Course</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Progress</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Enrollment Date</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enrolledStudents.map((enrollment, index) => {
                        const course = courses.find(c => c.id === enrollment.progress.courseId);
                        const progressPercentage = course ? 
                          (enrollment.progress.completedLectures.length / course.lectures.length) * 100 : 0;
                        
                        return (
                          <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                            <td className="py-3 px-4">
                              <div>
                                <p className="font-medium text-gray-900">{enrollment.user.name}</p>
                                <p className="text-sm text-gray-600">{enrollment.user.email}</p>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-medium text-gray-900">{course?.title}</p>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center space-x-2">
                                <div className="w-20 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${progressPercentage}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm text-gray-600">{Math.round(progressPercentage)}%</span>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">
                              {new Date(enrollment.enrollmentDate).toLocaleDateString()}
                            </td>
                            <td className="py-3 px-4">
                              {progressPercentage === 100 && !enrollment.progress.certificateIssued && (
                                <button
                                  onClick={() => issueCertificate(enrollment.user.id, enrollment.progress.courseId)}
                                  className="flex items-center space-x-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-lg text-sm hover:from-yellow-600 hover:to-orange-600 transition-all duration-300"
                                >
                                  <Award className="h-4 w-4" />
                                  <span>Issue Certificate</span>
                                </button>
                              )}
                              {enrollment.progress.certificateIssued && (
                                <span className="flex items-center space-x-1 text-green-600 text-sm">
                                  <Award className="h-4 w-4" />
                                  <span>Certified</span>
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Course Details Modal */}
        {selectedCourse && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-white/20 animate-scaleIn">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold gradient-text">{selectedCourse.title}</h2>
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-all duration-300"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Lectures Section */}
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-gray-900">Lectures</h3>
                      <button
                        onClick={() => setShowLectureForm(true)}
                        className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 text-sm"
                      >
                        <Video className="h-4 w-4" />
                        <span>Add Lecture</span>
                      </button>
                    </div>
                    
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {selectedCourse.lectures.map((lecture) => (
                        <div key={lecture.id} className="bg-gray-50 rounded-lg p-4 flex justify-between items-center">
                          <div>
                            <h4 className="font-medium text-gray-900">{lecture.title}</h4>
                            <p className="text-sm text-gray-600">{lecture.duration} minutes</p>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEditLecture(lecture)}
                              className="text-blue-600 hover:text-blue-700 p-1"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteLecture(lecture.id)}
                              className="text-red-600 hover:text-red-700 p-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Test Section */}
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-gray-900">Course Test</h3>
                      {!selectedCourse.test && (
                        <button
                          onClick={() => setShowTestForm(true)}
                          className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 text-sm"
                        >
                          <FileText className="h-4 w-4" />
                          <span>Add Test</span>
                        </button>
                      )}
                    </div>
                    
                    {selectedCourse.test ? (
                      <div className="bg-green-50 rounded-lg p-4">
                        <h4 className="font-medium text-gray-900">{selectedCourse.test.title}</h4>
                        <p className="text-sm text-gray-600">
                          {selectedCourse.test.questions.length} questions • Passing score: {selectedCourse.test.passingScore}%
                        </p>
                      </div>
                    ) : (
                      <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">No test created yet</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lecture Form Modal */}
        {showLectureForm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20 animate-scaleIn">
              <div className="p-6">
                <h2 className="text-3xl font-bold gradient-text mb-6">
                  {editingLecture ? 'Edit Lecture' : 'Add New Lecture'}
                </h2>
                
                <form onSubmit={handleLectureSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">
                      Lecture Title
                    </label>
                    <input
                      type="text"
                      required
                      value={lectureData.title}
                      onChange={(e) => setLectureData({...lectureData, title: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">
                      Description
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={lectureData.description}
                      onChange={(e) => setLectureData({...lectureData, description: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">
                      Video URL (YouTube embed link)
                    </label>
                    <input
                      type="url"
                      required
                      value={lectureData.videoUrl}
                      onChange={(e) => setLectureData({...lectureData, videoUrl: e.target.value})}
                      placeholder="https://www.youtube.com/embed/VIDEO_ID"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Duration (minutes)
                      </label>
                      <input
                        type="number"
                        required
                        value={lectureData.duration}
                        onChange={(e) => setLectureData({...lectureData, duration: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Order
                      </label>
                      <input
                        type="number"
                        required
                        value={lectureData.order}
                        onChange={(e) => setLectureData({...lectureData, order: parseInt(e.target.value)})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={resetLectureForm}
                      className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all duration-300 hover:scale-105"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105"
                    >
                      {editingLecture ? 'Update Lecture' : 'Add Lecture'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Test Form Modal */}
        {showTestForm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20 animate-scaleIn">
              <div className="p-6">
                <h2 className="text-3xl font-bold gradient-text mb-6">Create Course Test</h2>
                
                <form onSubmit={handleTestSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Test Title
                      </label>
                      <input
                        type="text"
                        required
                        value={testData.title}
                        onChange={(e) => setTestData({...testData, title: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Passing Score (%)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        required
                        value={testData.passingScore}
                        onChange={(e) => setTestData({...testData, passingScore: parseInt(e.target.value)})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-blue-400 bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Questions</h3>
                      <button
                        type="button"
                        onClick={addQuestion}
                        className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 text-sm"
                      >
                        <Plus className="h-4 w-4" />
                        <span>Add Question</span>
                      </button>
                    </div>

                    <div className="space-y-6">
                      {testData.questions.map((question, qIndex) => (
                        <div key={qIndex} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="font-medium text-gray-900">Question {qIndex + 1}</h4>
                            {testData.questions.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeQuestion(qIndex)}
                                className="text-red-600 hover:text-red-700 p-1"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                          
                          <div className="space-y-3">
                            <input
                              type="text"
                              required
                              placeholder="Enter your question"
                              value={question.question}
                              onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                            />
                            
                            <div className="grid grid-cols-2 gap-3">
                              {question.options.map((option, oIndex) => (
                                <div key={oIndex} className="flex items-center space-x-2">
                                  <input
                                    type="radio"
                                    name={`correct-${qIndex}`}
                                    checked={question.correctAnswer === oIndex}
                                    onChange={() => updateQuestion(qIndex, 'correctAnswer', oIndex)}
                                    className="text-blue-600"
                                  />
                                  <input
                                    type="text"
                                    required
                                    placeholder={`Option ${oIndex + 1}`}
                                    value={option}
                                    onChange={(e) => updateQuestionOption(qIndex, oIndex, e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={resetTestForm}
                      className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all duration-300 hover:scale-105"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105"
                    >
                      Create Test
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Courses List */}
        <div className="mb-8 animate-fadeIn">
          <div className="flex items-center space-x-3 mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Manage Courses</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500 to-transparent"></div>
          </div>
          
          {courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div key={course.id} className="relative">
                  <CourseCard
                    course={course}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    showActions={true}
                  />
                  <button
                    onClick={() => setSelectedCourse(course)}
                    className="absolute top-4 left-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-2 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/20">
              <div className="relative inline-block mb-6">
                <BookOpen className="h-20 w-20 text-gray-400 mx-auto floating" />
                <div className="absolute inset-0 bg-gray-400 rounded-full opacity-10 scale-0 animate-ping"></div>
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No courses yet</h3>
              <p className="text-gray-600 mb-4">Start by adding your first course.</p>
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105 mx-auto group"
              >
                <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
                <span>Add Course</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;