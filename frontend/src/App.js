import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/MainLayout';
import { ROLES } from './utils/constants';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';
import NotFound from './pages/NotFound';

// Admin Pages
import AdminDashboard from './admin/AdminDashboard';
import UserManagement from './admin/UserManagement';
import CreateUser from './admin/CreateUser';
import ApprovalQueue from './admin/ApprovalQueue';
import SystemSettings from './admin/SystemSettings';
import EnrollmentManager from './admin/EnrollmentManager';

// Student Pages
import StudentDashboard from './student/StudentDashboard';
import StudentProfile from './student/StudentProfile';
import StudentCourses from './student/StudentCourses';
import StudentFees from './student/StudentFees';

// Admission Pages
import AdmissionDashboard from './admission/AdmissionDashboard';
import ApplicationDetail from './admission/ApplicationDetail';

// Faculty Pages
import FacultyDashboard from './faculty/FacultyDashboard';
import CourseManager from './faculty/CourseManager';
import FacultyCourses from './faculty/FacultyCourses';
import FacultyGrading from './faculty/FacultyGrading';

// Finance Pages
import FinanceDashboard from './finance/FinanceDashboard';

// Create MUI theme
import theme from './theme';

// Dashboard router - redirects to appropriate dashboard based on role
const DashboardRouter = () => {
    const { user } = useAuth();

    switch (user?.role_name) {
        case ROLES.MAIN_ADMIN:
            return <Navigate to="/admin/dashboard" replace />;
        case ROLES.ADMISSION_OFFICER:
            return <Navigate to="/admission/dashboard" replace />;
        case ROLES.FACULTY_STAFF:
            return <Navigate to="/faculty/dashboard" replace />;
        case ROLES.FINANCIAL_OFFICER:
            return <Navigate to="/finance/dashboard" replace />;
        case ROLES.STUDENT:
            return <Navigate to="/student/dashboard" replace />;
        default:
            return <Navigate to="/unauthorized" replace />;
    }
};

const ProtectedLayout = ({ children, allowedRoles }) => (
    <ProtectedRoute allowedRoles={allowedRoles}>
        <MainLayout>{children}</MainLayout>
    </ProtectedRoute>
);

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <AuthProvider>
                <Router>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<Landing />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/unauthorized" element={<Unauthorized />} />

                        {/* Dashboard Router (Redirects) */}
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <DashboardRouter />
                                </ProtectedRoute>
                            }
                        />

                        {/* Admin Routes */}
                        <Route
                            path="/admin/dashboard"
                            element={<ProtectedLayout allowedRoles={[ROLES.MAIN_ADMIN]}><AdminDashboard /></ProtectedLayout>}
                        />
                        <Route
                            path="/admin/users"
                            element={<ProtectedLayout allowedRoles={[ROLES.MAIN_ADMIN]}><UserManagement /></ProtectedLayout>}
                        />
                        <Route
                            path="/admin/users/create"
                            element={<ProtectedLayout allowedRoles={[ROLES.MAIN_ADMIN]}><CreateUser /></ProtectedLayout>}
                        />
                        <Route
                            path="/admin/approvals"
                            element={<ProtectedLayout allowedRoles={[ROLES.MAIN_ADMIN]}><ApprovalQueue /></ProtectedLayout>}
                        />
                        <Route
                            path="/admin/settings"
                            element={<ProtectedLayout allowedRoles={[ROLES.MAIN_ADMIN]}><SystemSettings /></ProtectedLayout>}
                        />
                        <Route
                            path="/admin/enrollments"
                            element={<ProtectedLayout allowedRoles={[ROLES.MAIN_ADMIN]}><EnrollmentManager /></ProtectedLayout>}
                        />

                        {/* Student Routes */}
                        <Route
                            path="/student/dashboard"
                            element={<ProtectedLayout allowedRoles={[ROLES.STUDENT]}><StudentDashboard /></ProtectedLayout>}
                        />
                        <Route
                            path="/student/profile"
                            element={<ProtectedLayout allowedRoles={[ROLES.STUDENT]}><StudentProfile /></ProtectedLayout>}
                        />
                        <Route
                            path="/student/courses"
                            element={<ProtectedLayout allowedRoles={[ROLES.STUDENT]}><StudentCourses /></ProtectedLayout>}
                        />
                        <Route
                            path="/student/fees"
                            element={<ProtectedLayout allowedRoles={[ROLES.STUDENT]}><StudentFees /></ProtectedLayout>}
                        />

                        {/* Admission Routes */}
                        <Route
                            path="/admission/dashboard"
                            element={<ProtectedLayout allowedRoles={[ROLES.ADMISSION_OFFICER]}><AdmissionDashboard /></ProtectedLayout>}
                        />
                        <Route
                            path="/admission/applications/:id"
                            element={<ProtectedLayout allowedRoles={[ROLES.ADMISSION_OFFICER, ROLES.MAIN_ADMIN]}><ApplicationDetail /></ProtectedLayout>}
                        />

                        {/* Faculty Routes */}
                        <Route
                            path="/faculty/dashboard"
                            element={<ProtectedLayout allowedRoles={[ROLES.FACULTY_STAFF]}><FacultyDashboard /></ProtectedLayout>}
                        />
                        <Route
                            path="/faculty/courses"
                            element={<ProtectedLayout allowedRoles={[ROLES.FACULTY_STAFF]}><FacultyCourses /></ProtectedLayout>}
                        />
                        <Route
                            path="/faculty/grading"
                            element={<ProtectedLayout allowedRoles={[ROLES.FACULTY_STAFF]}><FacultyGrading /></ProtectedLayout>}
                        />
                        <Route
                            path="/faculty/courses/:courseId"
                            element={<ProtectedLayout allowedRoles={[ROLES.FACULTY_STAFF]}><CourseManager /></ProtectedLayout>}
                        />

                        {/* Finance Routes */}
                        <Route
                            path="/finance/dashboard"
                            element={<ProtectedLayout allowedRoles={[ROLES.FINANCIAL_OFFICER]}><FinanceDashboard /></ProtectedLayout>}
                        />

                        {/* 404 Not Found */}
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Router>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;
