import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';

export function Landing() {
  return (
    <div className="landing">
      <div className="landing-inner">
        <header className="landing-hero">
          <p className="eyebrow">Platform Commons Assignment</p>
          <h1>Student Management System</h1>
          <p className="lead">
            Manage admissions, courses, and enrollments. Admins oversee the
            school; students manage their profile and assigned courses.
          </p>
        </header>

        <div className="landing-grid">
          <Card title="Admin portal" subtitle="Admissions, courses & search">
            <ul className="feature-list">
              <li>Admit students with multiple addresses</li>
              <li>Create and manage courses</li>
              <li>Assign courses to students</li>
              <li>Search students by name or course</li>
            </ul>
            <Link to="/admin/login" className="btn btn-primary btn-block">
              Admin sign in
            </Link>
          </Card>

          <Card title="Student portal" subtitle="Profile & enrollments">
            <ul className="feature-list">
              <li>Verify with student code & date of birth</li>
              <li>Update profile and contact details</li>
              <li>View and search assigned courses</li>
              <li>Leave a course when needed</li>
            </ul>
            <Link to="/student/login" className="btn btn-secondary btn-block">
              Student sign in
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
