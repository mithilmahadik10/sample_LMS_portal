import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Course, CartItem, Purchase, StudentProgress, EnrolledStudent, Lecture, Test } from '../types';

interface CourseContextType {
  courses: Course[];
  addCourse: (course: Omit<Course, 'id' | 'createdAt' | 'enrollmentCount' | 'rating' | 'lectures'>) => void;
  updateCourse: (id: string, course: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  addLectureToCourse: (courseId: string, lecture: Omit<Lecture, 'id'>) => void;
  updateLecture: (courseId: string, lectureId: string, lecture: Partial<Lecture>) => void;
  deleteLecture: (courseId: string, lectureId: string) => void;
  addTestToCourse: (courseId: string, test: Test) => void;
  cart: CartItem[];
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  clearCart: () => void;
  purchases: Purchase[];
  purchaseCourses: (userId: string) => void;
  getUserPurchases: (userId: string) => Purchase[];
  studentProgress: StudentProgress[];
  updateProgress: (userId: string, courseId: string, lectureId: string) => void;
  submitTest: (userId: string, courseId: string, score: number) => void;
  getStudentProgress: (userId: string, courseId: string) => StudentProgress | undefined;
  getEnrolledStudents: (courseId: string) => EnrolledStudent[];
  getAllEnrolledStudents: () => EnrolledStudent[];
  issueCertificate: (userId: string, courseId: string) => void;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

const initialCourses: Course[] = [
  {
    id: '1',
    title: 'React Fundamentals',
    description: 'Learn the basics of React including components, props, state, and hooks.',
    instructor: 'Sarah Johnson',
    price: 99.99,
    duration: '8 weeks',
    level: 'Beginner',
    image: 'https://images.pexels.com/photos/11035539/pexels-photo-11035539.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Web Development',
    enrollmentCount: 1250,
    rating: 4.8,
    createdAt: '2024-01-15',
    lectures: [
      {
        id: '1',
        title: 'Introduction to React',
        description: 'Overview of React and its ecosystem',
        videoUrl: 'https://www.youtube.com/embed/o_qFFdbxt10',
        duration: 15,
        order: 1
      },
      {
        id: '2',
        title: 'Components and JSX',
        description: 'Understanding React components and JSX syntax',
        videoUrl: 'https://www.youtube.com/embed/o_qFFdbxt10',
        duration: 20,
        order: 2
      }
    ],
    test: {
      id: '1',
      title: 'React Fundamentals Quiz',
      passingScore: 70,
      questions: [
        {
          id: '1',
          question: 'What is JSX?',
          options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extension'],
          correctAnswer: 0
        },
        {
          id: '2',
          question: 'Which hook is used for state management?',
          options: ['useEffect', 'useState', 'useContext', 'useReducer'],
          correctAnswer: 1
        }
      ]
    }
  },
  {
    id: '2',
    title: 'Advanced JavaScript',
    description: 'Master advanced JavaScript concepts including closures, prototypes, and async programming.',
    instructor: 'Mike Chen',
    price: 149.99,
    duration: '12 weeks',
    level: 'Advanced',
    image: 'https://images.pexels.com/photos/574077/pexels-photo-574077.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Programming',
    enrollmentCount: 890,
    rating: 4.9,
    createdAt: '2024-01-10',
    lectures: [
      {
        id: '3',
        title: 'Closures and Scope',
        description: 'Deep dive into JavaScript closures',
        videoUrl: 'https://www.youtube.com/embed/o_qFFdbxt10',
        duration: 25,
        order: 1
      }
    ]
  }
];

export const CourseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [studentProgress, setStudentProgress] = useState<StudentProgress[]>([]);

  useEffect(() => {
    const savedCourses = localStorage.getItem('lms_courses');
    const savedCart = localStorage.getItem('lms_cart');
    const savedPurchases = localStorage.getItem('lms_purchases');
    const savedProgress = localStorage.getItem('lms_progress');

    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    }
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    if (savedPurchases) {
      setPurchases(JSON.parse(savedPurchases));
    }
    if (savedProgress) {
      setStudentProgress(JSON.parse(savedProgress));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('lms_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('lms_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('lms_purchases', JSON.stringify(purchases));
  }, [purchases]);

  useEffect(() => {
    localStorage.setItem('lms_progress', JSON.stringify(studentProgress));
  }, [studentProgress]);

  const addCourse = (courseData: Omit<Course, 'id' | 'createdAt' | 'enrollmentCount' | 'rating' | 'lectures'>) => {
    const newCourse: Course = {
      ...courseData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      enrollmentCount: 0,
      rating: 0,
      lectures: []
    };
    setCourses(prev => [...prev, newCourse]);
  };

  const updateCourse = (id: string, courseData: Partial<Course>) => {
    setCourses(prev => prev.map(course => 
      course.id === id ? { ...course, ...courseData } : course
    ));
  };

  const deleteCourse = (id: string) => {
    setCourses(prev => prev.filter(course => course.id !== id));
  };

  const addLectureToCourse = (courseId: string, lectureData: Omit<Lecture, 'id'>) => {
    const newLecture: Lecture = {
      ...lectureData,
      id: Date.now().toString()
    };

    setCourses(prev => prev.map(course => 
      course.id === courseId 
        ? { ...course, lectures: [...course.lectures, newLecture] }
        : course
    ));
  };

  const updateLecture = (courseId: string, lectureId: string, lectureData: Partial<Lecture>) => {
    setCourses(prev => prev.map(course => 
      course.id === courseId 
        ? {
            ...course,
            lectures: course.lectures.map(lecture =>
              lecture.id === lectureId ? { ...lecture, ...lectureData } : lecture
            )
          }
        : course
    ));
  };

  const deleteLecture = (courseId: string, lectureId: string) => {
    setCourses(prev => prev.map(course => 
      course.id === courseId 
        ? { ...course, lectures: course.lectures.filter(lecture => lecture.id !== lectureId) }
        : course
    ));
  };

  const addTestToCourse = (courseId: string, test: Test) => {
    setCourses(prev => prev.map(course => 
      course.id === courseId ? { ...course, test } : course
    ));
  };

  const addToCart = (course: Course) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.courseId === course.id);
      if (existingItem) {
        return prev.map(item =>
          item.courseId === course.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { courseId: course.id, course, quantity: 1 }];
    });
  };

  const removeFromCart = (courseId: string) => {
    setCart(prev => prev.filter(item => item.courseId !== courseId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const purchaseCourses = (userId: string) => {
    const newPurchases: Purchase[] = cart.map(item => ({
      id: Date.now().toString() + Math.random(),
      userId,
      courseId: item.courseId,
      course: item.course,
      purchaseDate: new Date().toISOString(),
      amount: item.course.price * item.quantity
    }));

    setPurchases(prev => [...prev, ...newPurchases]);
    
    // Initialize progress for new enrollments
    const newProgress: StudentProgress[] = cart.map(item => ({
      userId,
      courseId: item.courseId,
      completedLectures: [],
      certificateIssued: false
    }));

    setStudentProgress(prev => [...prev, ...newProgress]);
    
    // Update enrollment count
    cart.forEach(item => {
      updateCourse(item.courseId, {
        enrollmentCount: item.course.enrollmentCount + item.quantity
      });
    });

    clearCart();
  };

  const getUserPurchases = (userId: string) => {
    return purchases.filter(purchase => purchase.userId === userId);
  };

  const updateProgress = (userId: string, courseId: string, lectureId: string) => {
    setStudentProgress(prev => {
      const existingProgress = prev.find(p => p.userId === userId && p.courseId === courseId);
      
      if (existingProgress) {
        if (!existingProgress.completedLectures.includes(lectureId)) {
          const updatedProgress = {
            ...existingProgress,
            completedLectures: [...existingProgress.completedLectures, lectureId]
          };

          // Check if course is completed
          const course = courses.find(c => c.id === courseId);
          if (course && updatedProgress.completedLectures.length === course.lectures.length) {
            updatedProgress.completionDate = new Date().toISOString();
          }

          return prev.map(p => 
            p.userId === userId && p.courseId === courseId ? updatedProgress : p
          );
        }
      }
      
      return prev;
    });
  };

  const submitTest = (userId: string, courseId: string, score: number) => {
    setStudentProgress(prev => prev.map(p => 
      p.userId === userId && p.courseId === courseId 
        ? { ...p, testScore: score }
        : p
    ));
  };

  const getStudentProgress = (userId: string, courseId: string) => {
    return studentProgress.find(p => p.userId === userId && p.courseId === courseId);
  };

  const getEnrolledStudents = (courseId: string) => {
    const courseStudents = purchases.filter(p => p.courseId === courseId);
    const users = JSON.parse(localStorage.getItem('lms_users') || '[]');
    
    return courseStudents.map(purchase => {
      const user = users.find((u: any) => u.id === purchase.userId);
      const progress = getStudentProgress(purchase.userId, courseId);
      
      return {
        user: user || { id: purchase.userId, name: 'Unknown User', email: 'unknown@email.com', role: 'client' },
        enrollmentDate: purchase.purchaseDate,
        progress: progress || {
          userId: purchase.userId,
          courseId,
          completedLectures: [],
          certificateIssued: false
        }
      };
    });
  };

  const getAllEnrolledStudents = () => {
    const users = JSON.parse(localStorage.getItem('lms_users') || '[]');
    
    return purchases.map(purchase => {
      const user = users.find((u: any) => u.id === purchase.userId);
      const progress = getStudentProgress(purchase.userId, purchase.courseId);
      
      return {
        user: user || { id: purchase.userId, name: 'Unknown User', email: 'unknown@email.com', role: 'client' },
        enrollmentDate: purchase.purchaseDate,
        progress: progress || {
          userId: purchase.userId,
          courseId: purchase.courseId,
          completedLectures: [],
          certificateIssued: false
        }
      };
    });
  };

  const issueCertificate = (userId: string, courseId: string) => {
    setStudentProgress(prev => prev.map(p => 
      p.userId === userId && p.courseId === courseId 
        ? { ...p, certificateIssued: true }
        : p
    ));
  };

  const value = {
    courses,
    addCourse,
    updateCourse,
    deleteCourse,
    addLectureToCourse,
    updateLecture,
    deleteLecture,
    addTestToCourse,
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    purchases,
    purchaseCourses,
    getUserPurchases,
    studentProgress,
    updateProgress,
    submitTest,
    getStudentProgress,
    getEnrolledStudents,
    getAllEnrolledStudents,
    issueCertificate
  };

  return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>;
};

export const useCourses = () => {
  const context = useContext(CourseContext);
  if (context === undefined) {
    throw new Error('useCourses must be used within a CourseProvider');
  }
  return context;
};