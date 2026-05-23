import type { Address, Course, Gender, Student } from '../types';

function str(value: unknown): string | undefined {
  if (value == null || value === '') return undefined;
  return String(value);
}

function num(value: unknown): number {
  return Number(value ?? 0);
}

function collectAddresses(raw: Record<string, unknown>): Address[] {
  const list =
    raw.addresses ??
    raw.addressList ??
    raw.studentAddresses ??
    raw.studentAddressList;

  if (Array.isArray(list) && list.length > 0) {
    return list.map((a) => normalizeAddress(a as Record<string, unknown>));
  }

  const single = raw.address;
  if (single && typeof single === 'object' && !Array.isArray(single)) {
    return [normalizeAddress(single as Record<string, unknown>)];
  }

  return [];
}

export function normalizeAddress(raw: Record<string, unknown>): Address {
  const street =
    str(raw.street) ?? str(raw.line1) ?? str(raw.line_1) ?? null;
  const pincode =
    str(raw.pincode) ??
    str(raw.postalCode) ??
    str(raw.postal_code) ??
    null;

  return {
    id: raw.id != null ? num(raw.id) : undefined,
    type: (raw.type ?? raw.addressType ?? 'CURRENT') as Address['type'],
    street,
    city: String(raw.city ?? ''),
    state: String(raw.state ?? ''),
    pincode,
  };
}

export function normalizeCourse(raw: Record<string, unknown>): Course {
  return {
    id: num(raw.id),
    courseName: String(raw.courseName ?? raw.course_name ?? raw.name ?? ''),
    description: String(raw.description ?? ''),
    courseType: String(raw.courseType ?? raw.course_type ?? 'CORE'),
    duration: String(raw.duration ?? ''),
    topics: String(raw.topics ?? ''),
  };
}

export function normalizeStudent(raw: Record<string, unknown>): Student {
  const courses = raw.courses ?? raw.courseList ?? raw.enrolledCourses;
  const normalizedAddresses = collectAddresses(raw);

  return {
    id: num(raw.id ?? raw.studentId ?? raw.student_id),
    name: String(raw.name ?? raw.studentName ?? raw.student_name ?? ''),
    dateOfBirth: String(
      raw.dateOfBirth ?? raw.date_of_birth ?? raw.dob ?? '',
    ),
    gender: (raw.gender as Gender) ?? 'OTHER',
    studentCode: String(raw.studentCode ?? raw.student_code ?? ''),
    email: str(raw.email),
    mobileNumber: str(raw.mobileNumber ?? raw.mobile_number),
    fatherName: str(
      raw.fatherName ?? raw.father_name ?? raw.fathersName ?? raw.fathers_name,
    ),
    motherName: str(
      raw.motherName ?? raw.mother_name ?? raw.mothersName ?? raw.mothers_name,
    ),
    addresses:
      normalizedAddresses.length > 0 ? normalizedAddresses : undefined,
    courses: Array.isArray(courses)
      ? courses.map((c) => normalizeCourse(c as Record<string, unknown>))
      : undefined,
  };
}
