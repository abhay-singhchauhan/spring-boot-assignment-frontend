import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AppLayout } from './components/Layout';
import { AuthProvider } from './context/AuthContext';
import { Landing } from './pages/Landing';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdmitStudent } from './pages/admin/AdmitStudent';
import { AssignCourses } from './pages/admin/AssignCourses';
import { Courses } from './pages/admin/Courses';
import { SearchStudents } from './pages/admin/SearchStudents';
import { StudentLogin } from './pages/student/StudentLogin';
import { StudentDashboard } from './pages/student/StudentDashboard';
import { Profile } from './pages/student/Profile';
import { MyCourses } from './pages/student/MyCourses';

const adminNav = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/admit', label: 'Admit student' },
  { to: '/admin/courses', label: 'Courses' },
  { to: '/admin/assign', label: 'Assign courses' },
  { to: '/admin/search', label: 'Search' },
];

const studentNav = [
  { to: '/student', label: 'Dashboard', end: true },
  { to: '/student/profile', label: 'Profile' },
  { to: '/student/courses', label: 'My courses' },
];

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/student/login" element={<StudentLogin />} />

          <Route element={<ProtectedRoute role="ADMIN" />}>
            <Route
              element={<AppLayout title="Admin" navItems={adminNav} />}
            >
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/admit" element={<AdmitStudent />} />
              <Route path="/admin/courses" element={<Courses />} />
              <Route path="/admin/assign" element={<AssignCourses />} />
              <Route path="/admin/search" element={<SearchStudents />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute role="STUDENT" />}>
            <Route
              element={<AppLayout title="Student" navItems={studentNav} />}
            >
              <Route path="/student" element={<StudentDashboard />} />
              <Route path="/student/profile" element={<Profile />} />
              <Route path="/student/courses" element={<MyCourses />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
