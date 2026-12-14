export interface StudentProfile {
  studentId: string;
  nameTh: string;
  nameEn: string;
  birthDate: string;
  section: string;
  advisor: string;
  major: string;
  faculty: string;
  qualificationStatus: string;
}

export interface ScorePart {
  label: string;
  score: number;
  max: number;
}

export interface Course {
  id: string;
  code: string;
  nameTh: string;
  credits: number;
  section: string;
  totalScore: number;
  maxScore: number;
  grade: string;
  breakdown: ScorePart[];
}

export interface SemesterData {
  id: string;
  label: string;
  academicYear: string;
  status: string;
  courses: Course[];
}