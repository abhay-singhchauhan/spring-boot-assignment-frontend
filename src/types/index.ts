export type Gender = 'MALE' | 'FEMALE' | 'OTHER';

export type AddressType = 'PERMANENT' | 'CORRESPONDENCE' | 'CURRENT';

export type CourseType = 'CORE' | 'ELECTIVE' | 'OPTIONAL' | string;

export interface Address {
  id?: number;
  type: AddressType;
  street?: string | null;
  city: string;
  state: string;
  pincode?: string | null;
}

export interface Student {
  id: number;
  name: string;
  dateOfBirth: string;
  gender: Gender;
  studentCode: string;
  email?: string;
  mobileNumber?: string;
  fatherName?: string;
  motherName?: string;
  addresses?: Address[];
  courses?: Course[];
}

export interface Course {
  id: number;
  courseName: string;
  description: string;
  courseType: CourseType;
  duration: string;
  topics: string;
}

export interface AdminLoginRequest {
  username: string;
  password: string;
}

export interface StudentLoginRequest {
  studentCode: string;
  dateOfBirth: string;
}

export interface AuthResponse {
  accessToken: string;
  tokenType?: string;
  role: 'ADMIN' | 'STUDENT';
  studentId?: number;
}

export interface AdmitStudentRequest {
  name: string;
  dateOfBirth: string;
  gender: Gender;
  studentCode: string;
  addresses: Address[];
}

export interface CreateCourseRequest {
  courseName: string;
  description: string;
  courseType: CourseType;
  duration: string;
  topics: string;
}

export interface UpdateProfileRequest {
  email?: string;
  mobileNumber?: string;
  fatherName?: string;
  motherName?: string;
  addresses?: Address[];
}

export interface ApiError {
  message: string;
  status?: number;
}
