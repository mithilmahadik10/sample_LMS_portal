import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, CheckCircle, Clock, Award, RotateCcw, X } from 'lucide-react';
import { useCourses } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';

const CourseViewer: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { user } = useAuth();
  const { courses, getUserPurchases, getStudentProgress, updateProgress, submitTest } = useCourses();
  const navigate = useNavigate();
  
  const [selectedLecture, setSelectedLecture] = useState<string | null>(null);
  const [showTest, setShowTest] = useState(false);
  const [testAnswers, setTestAnswers] = useState<{ [key: string]: number }>({});
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [testScore, setTestScore] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);

  if (!courseId || !user) {
    navigate('/dashboard');
    return null;
  }

  const course = courses.find(c => c.id === courseId);
  const userPurchases = getUserPurchases(user.id);
  const isPurchased = userPurchases.some(purchase => purchase.courseId === courseId);
  const progress = getStudentProgress(user.id, courseId);

  useEffect(() => {
    if (!course || !isPurchased) {
      navigate('/dashboard');
      return;
    }

    if (course.lectures.length > 0 && !selectedLecture) {
      setSelectedLecture(course.lectures[0].id);
    }

    // Check if test was already taken
    if (progress?.testScore !== undefined) {
      setTestScore(progress.testScore);
      setTestSubmitted(true);
    }
  }, [course, isPurchased, navigate, selectedLecture, progress]);

  if (!course || !isPurchased) {
    return null;
  }

  const completedLectures = progress?.completedLectures || [];
  const progressPercentage = course.lectures.length > 0 
    ? (completedLectures.length / course.lectures.length) * 100 
    : 0;

  const handleLectureComplete = (lectureId: string) => {
    if (!completedLectures.includes(lectureId)) {
      updateProgress(user.id, courseId, lectureId);
    }
  };

  const handleTestAnswer = (questionId: string, answerIndex: number) => {
    setTestAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleTestSubmit = () => {
    if (!course.test) return;

    let correctAnswers = 0;
    course.test.questions.forEach(question => {
      if (testAnswers[question.id] === question.correctAnswer) {
        correctAnswers++;
      }
    });

    const score = (correctAnswers / course.test.questions.length) * 100;
    setTestScore(score);
    setTestSubmitted(true);
    setShowResults(true);
    submitTest(user.id, courseId, score);
  };

  const handleRetryTest = () => {
    setTestAnswers({});
    setTestSubmitted(false);
    setTestScore(null);
    setShowResults(false);
    setShowTest(true);
  };

  const selectedLectureData = course.lectures.find(l => l.id === selectedLecture);
  const isAllLecturesCompleted = course.lectures.length > 0 && completedLectures.length === course.lectures.length;
  const hasPassedTest = testScore !== null && testScore >= (course.test?.passingScore || 70);
  const canTakeTest = isAllLecturesCompleted && course.test && (!testSubmitted || (testScore !== null && testScore < (course.test?.passingScore || 70)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fadeIn">
          <button
            onClick={() => navigate('/my-courses')}
            className="mb-4 text-blue-600 hover:text-blue-700 flex items-center space-x-2 transition-colors duration-300"
          >
            <span>← Back to My Courses</span>
          </button>
          
          <h1 className="text-4xl font-bold gradient-text mb-2">{course.title}</h1>
          <p className="text-gray-600 text-lg mb-4">{course.description}</p>
          
          {/* Progress Bar */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-700">Course Progress</span>
              <span className="text-sm font-bold text-blue-600">{Math.round(progressPercentage)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="mt-3 text-sm text-gray-600">
              {completedLectures.length} of {course.lectures.length} lectures completed
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Lectures List */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 sticky top-8 border border-white/20 animate-slideInLeft">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Course Content</h2>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {course.lectures.map((lecture, index) => {
                  const isCompleted = completedLectures.includes(lecture.id);
                  const isSelected = selectedLecture === lecture.id;
                  
                  return (
                    <div
                      key={lecture.id}
                      onClick={() => setSelectedLecture(lecture.id)}
                      className={`p-3 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 ${
                        isSelected 
                          ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg' 
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          {isCompleted ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <Play className="h-5 w-5" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {index + 1}. {lecture.title}
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Clock className="h-3 w-3" />
                            <span className="text-xs">{lecture.duration} min</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Test Section */}
              {course.test && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Course Test</h3>
                  
                  {hasPassedTest ? (
                    <div className="bg-green-50 rounded-lg p-4 text-center">
                      <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <p className="text-green-800 font-medium">Test Passed!</p>
                      <p className="text-green-600 text-sm">Score: {Math.round(testScore!)}%</p>
                    </div>
                  ) : canTakeTest ? (
                    <button
                      onClick={() => setShowTest(true)}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-4 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105"
                    >
                      {testSubmitted ? 'Retry Test' : 'Take Test'}
                    </button>
                  ) : !isAllLecturesCompleted ? (
                    <div className="bg-yellow-50 rounded-lg p-4 text-center">
                      <p className="text-yellow-800 text-sm">Complete all lectures to unlock the test</p>
                    </div>
                  ) : null}

                  {testSubmitted && testScore !== null && testScore < (course.test?.passingScore || 70) && (
                    <div className="mt-3 bg-red-50 rounded-lg p-4 text-center">
                      <p className="text-red-800 font-medium">Test Failed</p>
                      <p className="text-red-600 text-sm">Score: {Math.round(testScore)}% (Need {course.test?.passingScore}%)</p>
                      <button
                        onClick={handleRetryTest}
                        className="mt-2 flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 mx-auto text-sm"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>Retry Test</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Main Content - Video Player */}
          <div className="lg:col-span-3">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-white/20 animate-slideInRight">
              {selectedLectureData ? (
                <>
                  {/* Video Player */}
                  <div className="aspect-video bg-black">
                    <iframe
                      src={selectedLectureData.videoUrl}
                      title={selectedLectureData.title}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  </div>

                  {/* Lecture Info */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-2xl font-bold text-gray-900">{selectedLectureData.title}</h2>
                      {!completedLectures.includes(selectedLectureData.id) && (
                        <button
                          onClick={() => handleLectureComplete(selectedLectureData.id)}
                          className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105"
                        >
                          <CheckCircle className="h-5 w-5" />
                          <span>Mark Complete</span>
                        </button>
                      )}
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed">{selectedLectureData.description}</p>
                    
                    <div className="mt-4 flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{selectedLectureData.duration} minutes</span>
                      </div>
                      {completedLectures.includes(selectedLectureData.id) && (
                        <div className="flex items-center space-x-1 text-green-600">
                          <CheckCircle className="h-4 w-4" />
                          <span>Completed</span>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-12 text-center">
                  <Play className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Select a lecture to start learning</h3>
                  <p className="text-gray-600">Choose a lecture from the sidebar to begin watching.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Test Modal */}
        {showTest && course.test && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20 animate-scaleIn">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold gradient-text">{course.test.title}</h2>
                  <button
                    onClick={() => setShowTest(false)}
                    className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-all duration-300"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="mb-6 bg-blue-50 rounded-lg p-4">
                  <p className="text-blue-800">
                    <strong>Instructions:</strong> Answer all questions to complete the test. 
                    You need {course.test.passingScore}% to pass.
                  </p>
                </div>

                <div className="space-y-6">
                  {course.test.questions.map((question, qIndex) => (
                    <div key={question.id} className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        {qIndex + 1}. {question.question}
                      </h3>
                      
                      <div className="space-y-3">
                        {question.options.map((option, oIndex) => (
                          <label
                            key={oIndex}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white cursor-pointer transition-colors duration-200"
                          >
                            <input
                              type="radio"
                              name={`question-${question.id}`}
                              value={oIndex}
                              checked={testAnswers[question.id] === oIndex}
                              onChange={() => handleTestAnswer(question.id, oIndex)}
                              className="text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-gray-700">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setShowTest(false)}
                    className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all duration-300 hover:scale-105"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleTestSubmit}
                    disabled={Object.keys(testAnswers).length !== course.test.questions.length}
                    className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Test
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Test Results Modal */}
        {showResults && course.test && testScore !== null && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20 animate-scaleIn">
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                    testScore >= course.test.passingScore ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    <Award className={`h-8 w-8 ${
                      testScore >= course.test.passingScore ? 'text-green-600' : 'text-red-600'
                    }`} />
                  </div>
                  
                  <h2 className="text-3xl font-bold mb-2">
                    {testScore >= course.test.passingScore ? (
                      <span className="text-green-600">Test Passed!</span>
                    ) : (
                      <span className="text-red-600">Test Failed</span>
                    )}
                  </h2>
                  
                  <p className="text-xl text-gray-600">
                    Your Score: <span className="font-bold">{Math.round(testScore)}%</span>
                  </p>
                  <p className="text-gray-500">
                    Passing Score: {course.test.passingScore}%
                  </p>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900">Review Your Answers</h3>
                  
                  {course.test.questions.map((question, qIndex) => {
                    const userAnswer = testAnswers[question.id];
                    const isCorrect = userAnswer === question.correctAnswer;
                    
                    return (
                      <div key={question.id} className={`rounded-lg p-6 border-2 ${
                        isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                      }`}>
                        <div className="flex items-start space-x-3 mb-4">
                          <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                            isCorrect ? 'bg-green-500' : 'bg-red-500'
                          }`}>
                            {isCorrect ? (
                              <CheckCircle className="h-4 w-4 text-white" />
                            ) : (
                              <X className="h-4 w-4 text-white" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-semibold text-gray-900 mb-3">
                              {qIndex + 1}. {question.question}
                            </h4>
                            
                            <div className="space-y-2">
                              {question.options.map((option, oIndex) => {
                                const isUserAnswer = userAnswer === oIndex;
                                const isCorrectAnswer = question.correctAnswer === oIndex;
                                
                                return (
                                  <div
                                    key={oIndex}
                                    className={`p-3 rounded-lg border ${
                                      isCorrectAnswer
                                        ? 'bg-green-100 border-green-300 text-green-800'
                                        : isUserAnswer && !isCorrectAnswer
                                        ? 'bg-red-100 border-red-300 text-red-800'
                                        : 'bg-white border-gray-200 text-gray-700'
                                    }`}
                                  >
                                    <div className="flex items-center space-x-2">
                                      {isCorrectAnswer && (
                                        <CheckCircle className="h-4 w-4 text-green-600" />
                                      )}
                                      {isUserAnswer && !isCorrectAnswer && (
                                        <X className="h-4 w-4 text-red-600" />
                                      )}
                                      <span>{option}</span>
                                      {isUserAnswer && (
                                        <span className="text-xs font-medium">
                                          (Your answer)
                                        </span>
                                      )}
                                      {isCorrectAnswer && (
                                        <span className="text-xs font-medium">
                                          (Correct answer)
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-center space-x-3 mt-8 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setShowResults(false)}
                    className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all duration-300 hover:scale-105"
                  >
                    Close
                  </button>
                  
                  {testScore < course.test.passingScore && (
                    <button
                      onClick={handleRetryTest}
                      className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 button-glow hover:shadow-lg transform hover:scale-105"
                    >
                      <RotateCcw className="h-5 w-5" />
                      <span>Retry Test</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseViewer;