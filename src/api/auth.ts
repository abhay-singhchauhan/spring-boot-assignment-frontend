import {
  apiRequest,
  setAuthRole,
  setStudentId,
  setToken,
} from './client';
import type {
  AdminLoginRequest,
  AuthResponse,
  StudentLoginRequest,
} from '../types';

function studentIdFromToken(token: string): number | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1] ?? '')) as Record<
      string,
      unknown
    >;
    const id = payload.studentId ?? payload.student_id;
    return id != null ? Number(id) : null;
  } catch {
    return null;
  }
}

export async function adminLogin(
  credentials: AdminLoginRequest,
): Promise<AuthResponse> {
  const data = await apiRequest<AuthResponse>('/auth/admin/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
  setToken(data.accessToken);
  setAuthRole(
    data.role?.toUpperCase() === 'STUDENT' ? 'STUDENT' : 'ADMIN',
  );
  return data;
}

export async function studentLogin(
  credentials: StudentLoginRequest,
): Promise<AuthResponse> {
  const data = await apiRequest<AuthResponse>('/auth/student/validate', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
  setToken(data.accessToken);
  setAuthRole('STUDENT');
  const studentId =
    data.studentId ?? studentIdFromToken(data.accessToken) ?? null;
  if (studentId != null) {
    setStudentId(studentId);
  }
  return data;
}
