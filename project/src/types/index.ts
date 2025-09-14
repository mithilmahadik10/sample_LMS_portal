export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'client';
}

export interface Lecture {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: number; // in minutes
  order: number;
}

export interface Test {
  id: string;
  title: string;
  questions: Question[];
  passingScore: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  price: number;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  image: string;
  category: string;
  enrollmentCount: number;
  rating: number;
  createdAt: string;
  lectures: Lecture[];
  test?: Test;
}

export interface CartItem {
  courseId: string;
  course: Course;
  quantity: number;
}

export interface Purchase {
  id: string;
  userId: string;
  courseId: string;
  course: Course;
  purchaseDate: string;
  amount: number;
}

export interface StudentProgress {
  userId: string;
  courseId: string;
  completedLectures: string[];
  testScore?: number;
  completionDate?: string;
  certificateIssued: boolean;
}

export interface EnrolledStudent {
  user: User;
  enrollmentDate: string;
  progress: StudentProgress;
}