import { useEffect, useState, type FormEvent } from 'react';
import { createCourse, getCourses } from '../../api/admin';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FormField, Input, Select, Textarea } from '../../components/ui/FormField';
import type { ApiError, Course, CourseType } from '../../types';

export function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [courseName, setCourseName] = useState('');
  const [description, setDescription] = useState('');
  const [courseType, setCourseType] = useState<CourseType>('CORE');
  const [duration, setDuration] = useState('');
  const [topics, setTopics] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(true);

  async function loadCourses() {
    setListLoading(true);
    try {
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Failed to load courses');
    } finally {
      setListLoading(false);
    }
  }

  useEffect(() => {
    loadCourses();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await createCourse({
        courseName,
        description,
        courseType,
        duration,
        topics,
      });
      setSuccess('Course created successfully');
      setCourseName('');
      setDescription('');
      setDuration('');
      setTopics('');
      await loadCourses();
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message ?? 'Failed to create course');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="split-layout">
      <Card title="Add course" subtitle="Upload course details">
        <form className="form-stack" onSubmit={handleSubmit}>
          {error && <Alert variant="error">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          <FormField label="Course name">
            <Input
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
              required
            />
          </FormField>
          <FormField label="Description">
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </FormField>
          <div className="form-row">
            <FormField label="Course type">
              <Select
                value={courseType}
                onChange={(e) => setCourseType(e.target.value as CourseType)}
              >
                <option value="CORE">Core</option>
                <option value="ELECTIVE">Elective</option>
                <option value="OPTIONAL">Optional</option>
              </Select>
            </FormField>
            <FormField label="Duration">
              <Input
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g. 12 weeks"
                required
              />
            </FormField>
          </div>
          <FormField label="Topics" hint="Comma-separated or free text">
            <Textarea
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
              required
            />
          </FormField>
          <Button type="submit" loading={loading}>
            Create course
          </Button>
        </form>
      </Card>

      <Card title="Course catalog" subtitle="All available courses">
        {listLoading ? (
          <p className="muted">Loading courses…</p>
        ) : courses.length === 0 ? (
          <p className="muted">No courses yet.</p>
        ) : (
          <ul className="data-list">
            {courses.map((course) => (
              <li key={course.id} className="data-list-item">
                <div>
                  <strong>{course.courseName}</strong>
                  <span className="badge">{course.courseType}</span>
                </div>
                <p className="muted">{course.description}</p>
                <p className="meta">
                  Duration: {course.duration} · Topics: {course.topics}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
