import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';

export function StudentDashboard() {
  return (
    <div className="dashboard-grid">
      <Link to="/student/profile" className="dashboard-tile">
        <Card title="My profile" subtitle="Update contact & address details">
          <span className="tile-cta">Open →</span>
        </Card>
      </Link>
      <Link to="/student/courses" className="dashboard-tile">
        <Card title="My courses" subtitle="View, search, or leave courses">
          <span className="tile-cta">Open →</span>
        </Card>
      </Link>
    </div>
  );
}
