import { useEffect, useState, type FormEvent } from 'react';
import {
  assignCourses,
  getAllStudents,
  getCourses,
} from '../../api/admin';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FormField, Select } from '../../components/ui/FormField';
import type { ApiError, Course, Student } from '../../types';

export function AssignCourses() {
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [studentId, setStudentId] = useState('');
  const [selectedCourseIds, setSelectedCourseIds] = useState<number[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Promise.all([getAllStudents(), getCourses()])
      .then(([s, c]) => {
        setStudents(s);
        setCourses(c);
      })
      .catch((err: ApiError) => {
        setError(err.message ?? 'Failed to load data');
      });
  }, []);

  function toggleCourse(id: number) {
    setSelectedCourseIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!studentId || selectedCourseIds.length === 0) {
      setError('Select a student and at least one course');
      return;
    }
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await assignCourses(Number(studentId), selectedCourseIds);
      setSuccess('Courses assigned successfully');
      setSelectedCourseIds([]);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Assignment failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card title="Assign courses" subtitle="Enroll a student in courses">
      <form className="form-stack" onSubmit={handleSubmit}>
        {error && <Alert variant="error">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <FormField label="Student">
          <Select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
          >
            <option value="">Select student…</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.studentCode})
              </option>
            ))}
          </Select>
        </FormField>

        <fieldset className="fieldset">
          <legend>Courses</legend>
          {courses.length === 0 ? (
            <p className="muted">No courses available. Create courses first.</p>
          ) : (
            <ul className="checkbox-list">
              {courses.map((course) => (
                <li key={course.id}>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectedCourseIds.includes(course.id)}
                      onChange={() => toggleCourse(course.id)}
                    />
                    <span>
                      {course.courseName}
                      <small className="muted"> — {course.topics}</small>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </fieldset>

        <Button type="submit" loading={loading}>
          Assign selected courses
        </Button>
      </form>
    </Card>
  );
}
