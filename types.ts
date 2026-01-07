
export interface Group {
  id: string;
  name: string;
  schedule: string[]; // e.g. ["الإثنين 04:00 م", "الخميس 06:00 م"]
  costPerLecture: number;
  studentsCount: number;
}

export interface Student {
  id: string;
  name: string;
  phone: string;
  groupId: string;
  qrCode: string;
}

export interface Exam {
  id: string;
  title: string;
  groupId: string;
  date: string;
}

export interface Grade {
  studentId: string;
  examId: string;
  score: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'حاضر' | 'غائب';
  groupId: string;
}

export interface PaymentRecord {
  id: string;
  studentId: string;
  amount: number;
  date: string;
  lectureDate: string;
}
