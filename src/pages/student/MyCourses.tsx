import { useEffect, useState, type FormEvent } from 'react';
import {
  getMyCourses,
  leaveCourse,
  searchMyCourses,
} from '../../api/student';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FormField, Input } from '../../components/ui/FormField';
import type { ApiError, Course } from '../../types';

export function MyCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<number | null>(null);

  async function loadCourses() {
    setLoading(true);
    try {
      const data = await getMyCourses();
      setCourses(data);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCourses();
  }, []);

  async function handleSearch(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = query.trim()
        ? await searchMyCourses(query)
        : await getMyCourses();
      setCourses(data);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Search failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleLeave(courseId: number) {
    if (!confirm('Leave this course?')) return;
    setActionId(courseId);
    setError('');
    setSuccess('');
    try {
      await leaveCourse(courseId);
      setSuccess('You have left the course');
      await loadCourses();
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Could not leave course');
    } finally {
      setActionId(null);
    }
  }

  return (
    <Card title="My courses" subtitle="Courses you are enrolled in">
      <form className="form-inline" onSubmit={handleSearch}>
        <FormField label="Search topics / courses">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Java, Mathematics"
          />
        </FormField>
        <Button type="submit" variant="secondary" loading={loading}>
          Search
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setQuery('');
            loadCourses();
          }}
        >
          Reset
        </Button>
      </form>

      {error && <Alert variant="error">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {loading ? (
        <p className="muted">Loading…</p>
      ) : courses.length === 0 ? (
        <p className="muted">No courses assigned.</p>
      ) : (
        <ul className="data-list">
          {courses.map((course) => (
            <li key={course.id} className="data-list-item course-item">
              <div>
                <strong>{course.courseName}</strong>
                <span className="badge">{course.courseType}</span>
              </div>
              <p className="muted">{course.description}</p>
              <p className="meta">
                {course.duration} · Topics: {course.topics}
              </p>
              <Button
                variant="danger"
                loading={actionId === course.id}
                onClick={() => handleLeave(course.id)}
              >
                Leave course
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
