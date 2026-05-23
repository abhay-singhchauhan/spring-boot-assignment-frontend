import type { ApiError } from '../types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api';

export function getToken(): string | null {
  return localStorage.getItem('sms_token');
}

export function setToken(token: string | null): void {
  if (token) {
    localStorage.setItem('sms_token', token);
  } else {
    localStorage.removeItem('sms_token');
  }
}

export function getAuthRole(): 'ADMIN' | 'STUDENT' | null {
  const role = localStorage.getItem('sms_role');
  if (role === 'ADMIN' || role === 'STUDENT') return role;
  return null;
}

export function setAuthRole(role: 'ADMIN' | 'STUDENT' | null): void {
  if (role) {
    localStorage.setItem('sms_role', role.toUpperCase() as 'ADMIN' | 'STUDENT');
  } else {
    localStorage.removeItem('sms_role');
  }
}

export function clearAuth(): void {
  setToken(null);
  setAuthRole(null);
  localStorage.removeItem('sms_student_id');
}

export function getStudentId(): number | null {
  const id = localStorage.getItem('sms_student_id');
  return id ? Number(id) : null;
}

export function setStudentId(id: number | null): void {
  if (id != null) {
    localStorage.setItem('sms_student_id', String(id));
  } else {
    localStorage.removeItem('sms_student_id');
  }
}

async function parseError(res: Response): Promise<ApiError> {
  try {
    const body = await res.json();
    const message =
      body?.message ?? body?.error ?? body?.detail ?? res.statusText;
    return { message, status: res.status };
  } catch {
    return { message: res.statusText || 'Request failed', status: res.status };
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers ?? {}),
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    throw await parseError(res);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  if (!text) return undefined as T;
  return JSON.parse(text) as T;
}

export { BASE_URL };
