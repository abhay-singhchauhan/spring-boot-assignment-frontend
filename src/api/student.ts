import { apiRequest } from './client';
import { normalizeCourse, normalizeStudent } from './normalize';
import { toAddressPayload } from '../utils/address';
import type { Course, Student, UpdateProfileRequest } from '../types';

export async function getProfile(): Promise<Student> {
  const data = await apiRequest<Record<string, unknown>>('/student/profile');
  return normalizeStudent(data);
}

export async function updateProfile(
  payload: UpdateProfileRequest,
): Promise<Student> {
  const body = {
    ...payload,
    addresses: payload.addresses?.map(toAddressPayload),
  };
  const data = await apiRequest<Record<string, unknown>>('/student/profile', {
    method: 'PUT',
    body: JSON.stringify(body),
  });
  return normalizeStudent(data);
}

export async function getMyCourses(): Promise<Course[]> {
  const data = await apiRequest<Record<string, unknown>[] | Course[]>(
    '/student/courses',
  );
  return (Array.isArray(data) ? data : []).map((item) =>
    normalizeCourse(item as Record<string, unknown>),
  );
}

export async function searchMyCourses(query: string): Promise<Course[]> {
  const params = new URLSearchParams({ q: query });
  const data = await apiRequest<Record<string, unknown>[] | Course[]>(
    `/student/courses/search?${params}`,
  );
  return (Array.isArray(data) ? data : []).map((item) =>
    normalizeCourse(item as Record<string, unknown>),
  );
}

export async function leaveCourse(courseId: number): Promise<void> {
  return apiRequest<void>(`/student/courses/${courseId}`, {
    method: 'DELETE',
  });
}
