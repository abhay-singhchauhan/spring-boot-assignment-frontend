import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';

const links = [
  {
    to: '/admin/admit',
    title: 'Admit student',
    desc: 'Register a new student with addresses',
  },
  {
    to: '/admin/courses',
    title: 'Courses',
    desc: 'Create and view course catalog',
  },
  {
    to: '/admin/assign',
    title: 'Assign courses',
    desc: 'Enroll students in courses',
  },
  {
    to: '/admin/search',
    title: 'Search',
    desc: 'Find students by name or course',
  },
];

export function AdminDashboard() {
  return (
    <div className="dashboard-grid">
      {links.map((item) => (
        <Link key={item.to} to={item.to} className="dashboard-tile">
          <Card title={item.title} subtitle={item.desc}>
            <span className="tile-cta">Open →</span>
          </Card>
        </Link>
      ))}
    </div>
  );
}
