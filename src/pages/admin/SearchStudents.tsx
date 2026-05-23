import { useEffect, useState, type FormEvent } from 'react';
import {
  getCourses,
  getStudentsByCourse,
  searchStudentsByName,
} from '../../api/admin';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FormField, Input, Select } from '../../components/ui/FormField';
import type { ApiError, Course, Student } from '../../types';

function StudentResults({ students }: { students: Student[] }) {
  if (students.length === 0) {
    return <p className="muted">No students found.</p>;
  }
  return (
    <ul className="data-list">
      {students.map((s) => (
        <li key={s.id} className="data-list-item">
          <strong>{s.name}</strong>
          <p className="meta">
            Code: {s.studentCode} · DOB: {s.dateOfBirth} · {s.gender}
          </p>
          {s.courses && s.courses.length > 0 && (
            <p className="meta">
              Courses: {s.courses.map((c) => c.courseName).join(', ')}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

export function SearchStudents() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [nameQuery, setNameQuery] = useState('');
  const [courseId, setCourseId] = useState('');
  const [byNameResults, setByNameResults] = useState<Student[] | null>(null);
  const [byCourseResults, setByCourseResults] = useState<Student[] | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCourses()
      .then(setCourses)
      .catch(() => {});
  }, []);

  async function searchByName(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    setByNameResults(null);
    try {
      const results = await searchStudentsByName(nameQuery);
      setByNameResults(results);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Search failed');
    } finally {
      setLoading(false);
    }
  }

  async function searchByCourse(e: FormEvent) {
    e.preventDefault();
    if (!courseId) return;
    setError('');
    setLoading(true);
    setByCourseResults(null);
    try {
      const results = await getStudentsByCourse(Number(courseId));
      setByCourseResults(results);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Search failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="split-layout">
      <Card title="Search by name">
        <form className="form-stack" onSubmit={searchByName}>
          <FormField label="Student name">
            <Input
              value={nameQuery}
              onChange={(e) => setNameQuery(e.target.value)}
              placeholder="Partial or full name"
              required
            />
          </FormField>
          <Button type="submit" loading={loading}>
            Search
          </Button>
        </form>
        {byNameResults && <StudentResults students={byNameResults} />}
      </Card>

      <Card title="Students in course">
        <form className="form-stack" onSubmit={searchByCourse}>
          {error && <Alert variant="error">{error}</Alert>}
          <FormField label="Course">
            <Select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              required
            >
              <option value="">Select course…</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.courseName}
                </option>
              ))}
            </Select>
          </FormField>
          <Button type="submit" loading={loading}>
            Find students
          </Button>
        </form>
        {byCourseResults && <StudentResults students={byCourseResults} />}
      </Card>
    </div>
  );
}
