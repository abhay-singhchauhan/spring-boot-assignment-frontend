import { apiRequest } from './client';
import { toAddressPayload } from '../utils/address';
import type {
  AdmitStudentRequest,
  Course,
  CreateCourseRequest,
  Student,
} from '../types';

export async function admitStudent(
  payload: AdmitStudentRequest,
): Promise<Student> {
  return apiRequest<Student>('/admin/student', {
    method: 'POST',
    body: JSON.stringify({
      ...payload,
      addresses: payload.addresses.map(toAddressPayload),
    }),
  });
}

export async function createCourse(
  payload: CreateCourseRequest,
): Promise<Course> {
  return apiRequest<Course>('/admin/course', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getCourses(): Promise<Course[]> {
  return apiRequest<Course[]>('/admin/courses');
}

export async function assignCourse(
  studentId: number,
  courseId: number,
): Promise<void> {
  return apiRequest<void>(`/admin/student/${studentId}/course/${courseId}`, {
    method: 'POST',
  });
}

export async function assignCourses(
  studentId: number,
  courseIds: number[],
): Promise<void> {
  await Promise.all(
    courseIds.map((courseId) => assignCourse(studentId, courseId)),
  );
}

export async function searchStudentsByName(
  name: string,
): Promise<Student[]> {
  const params = new URLSearchParams({ name });
  return apiRequest<Student[]>(`/admin/students/search?${params}`);
}

export async function getStudentsByCourse(
  courseId: number,
): Promise<Student[]> {
  return apiRequest<Student[]>(`/admin/students/by-course/${courseId}`);
}

export async function getAllStudents(): Promise<Student[]> {
  return apiRequest<Student[]>('/admin/students');
}
