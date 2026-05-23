import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  role: 'ADMIN' | 'STUDENT';
}

export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const { isAuthenticated, role: userRole } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={role === 'ADMIN' ? '/admin/login' : '/student/login'} replace />;
  }

  if (userRole?.toUpperCase() !== role) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
