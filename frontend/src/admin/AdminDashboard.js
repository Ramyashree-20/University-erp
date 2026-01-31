import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Paper, Grid, Box, Card, CardContent,
    Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    Chip, CircularProgress
} from '@mui/material';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
    People, School, Assignment, AccountBalance,
    TrendingUp, PendingActions
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const AdminDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalStudents: 0,
        pendingApprovals: 0,
        pendingApplications: 0,
    });
    const [recentUsers, setRecentUsers] = useState([]);
    const [recentApplications, setRecentApplications] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            // Fetch users
            const usersRes = await api.get('/users/users/');
            const users = usersRes.data.results || usersRes.data;

            // Fetch students
            const studentsRes = await api.get('/users/students/');
            const students = studentsRes.data.results || studentsRes.data;

            // Fetch applications
            const applicationsRes = await api.get('/admission/applications/');
            const applications = applicationsRes.data.results || applicationsRes.data;

            // Calculate stats
            const pendingUsers = users.filter(u => !u.is_approved).length;
            const pendingApps = applications.filter(a => a.status === 'pending').length;

            setStats({
                totalUsers: users.length,
                totalStudents: students.length,
                pendingApprovals: pendingUsers,
                pendingApplications: pendingApps,
            });

            // Set recent data (last 5)
            setRecentUsers(users.slice(0, 5));
            setRecentApplications(applications.slice(0, 5));

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const StatCard = ({ title, value, icon: Icon, color, onClick, gradient }) => (
        <Card
            sx={{
                height: '100%',
                cursor: onClick ? 'pointer' : 'default',
                borderRadius: 3,
                background: gradient || 'white',
                color: gradient ? 'white' : 'inherit',
                transition: 'transform 0.2s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6
                }
            }}
            onClick={onClick}
            elevation={2}
        >
            <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography color={gradient ? 'rgba(255,255,255,0.8)' : 'textSecondary'} gutterBottom variant="overline" fontWeight="bold">
                            {title}
                        </Typography>
                        <Typography variant="h3" component="h2" fontWeight="bold">
                            {value}
                        </Typography>
                    </Box>
                    <Icon style={{ fontSize: 48, color: gradient ? 'white' : color, opacity: gradient ? 0.8 : 1 }} />
                </Box>
            </CardContent>
        </Card>
    );

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
                <CircularProgress />
            </Container>
        );
    }

    return (
        <PageTransition>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Admin Dashboard
                </Typography>
                <Typography variant="subtitle1" color="textSecondary" gutterBottom>
                    Welcome back, {user?.full_name}!
                </Typography>

                {/* Stats Grid */}
                <Grid container spacing={3} sx={{ mt: 2 }}>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            title="Total Users"
                            value={stats.totalUsers}
                            icon={People}
                            gradient="linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)" // Blue
                            onClick={() => navigate('/admin/users')}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            title="Total Students"
                            value={stats.totalStudents}
                            icon={School}
                            gradient="linear-gradient(135deg, #10B981 0%, #047857 100%)" // Green
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            title="Pending Approvals"
                            value={stats.pendingApprovals}
                            icon={PendingActions}
                            gradient="linear-gradient(135deg, #F59E0B 0%, #B45309 100%)" // Orange
                            onClick={() => navigate('/admin/approvals')}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <StatCard
                            title="Pending Applications"
                            value={stats.pendingApplications}
                            icon={Assignment}
                            gradient="linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)" // Purple
                        />
                    </Grid>
                </Grid>

                {/* Analytics Chart */}
                <Paper sx={{ p: 3, mt: 4, borderRadius: 3, height: 400 }} elevation={2}>
                    <Typography variant="h6" gutterBottom fontWeight="bold" color="primary">System Overview Analytics</Typography>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={[
                                { name: 'Total Users', count: stats.totalUsers },
                                { name: 'Students', count: stats.totalStudents },
                                { name: 'Pending Users', count: stats.pendingApprovals },
                                { name: 'Admission Requests', count: stats.pendingApplications },
                            ]}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <RechartsTooltip />
                            <Legend />
                            <Bar dataKey="count" fill="#4f46e5" radius={[5, 5, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Paper>

                {/* Recent Users */}
                <Box mt={4}>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <Typography variant="h6" fontWeight={600}>Recent Users</Typography>
                        <Button variant="outlined" onClick={() => navigate('/admin/users')}>
                            View All
                        </Button>
                    </Box>
                    <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 2 }}>
                        <Table>
                            <TableHead sx={{ bgcolor: '#F9FAFB' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {recentUsers.map((user) => (
                                    <TableRow key={user.id} hover>
                                        <TableCell>{user.full_name}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>{user.role_name}</TableCell>
                                        <TableCell>
                                            <Chip
                                                label={user.is_approved ? 'Approved' : 'Pending'}
                                                color={user.is_approved ? 'success' : 'warning'}
                                                size="small"
                                                variant={user.is_approved ? 'filled' : 'outlined'}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>

                {/* Recent Applications */}
                <Box mt={4}>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <Typography variant="h6" fontWeight={600}>Recent Applications</Typography>
                        <Button variant="outlined">View All</Button>
                    </Box>
                    <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 2 }}>
                        <Table>
                            <TableHead sx={{ bgcolor: '#F9FAFB' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 600 }}>Applicant</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Program</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {recentApplications.map((app) => (
                                    <TableRow key={app.id} hover>
                                        <TableCell>{app.applicant_name}</TableCell>
                                        <TableCell>{app.program_display}</TableCell>
                                        <TableCell>{new Date(app.application_date).toLocaleDateString()}</TableCell>
                                        <TableCell>
                                            <Chip
                                                label={app.status_display}
                                                color={
                                                    app.status === 'approved' ? 'success' :
                                                        app.status === 'rejected' ? 'error' :
                                                            app.status === 'under_review' ? 'info' : 'default'
                                                }
                                                size="small"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                onClick={() => navigate(`/admission/applications/${app.id}`)}
                                            >
                                                Review
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>

                {/* Quick Actions */}
                <Box mt={4} mb={2}>
                    <Typography variant="h6" gutterBottom fontWeight={600}>Quick Actions</Typography>
                    <Grid container spacing={2}>
                        <Grid item>
                            <Button
                                variant="contained"
                                color="primary"
                                onClick={() => navigate('/admin/users/create')}
                                sx={{ borderRadius: 2 }}
                            >
                                Create User
                            </Button>
                        </Grid>
                        <Grid item>
                            <Button
                                variant="contained"
                                color="secondary"
                                onClick={() => navigate('/admin/approvals')}
                                sx={{ borderRadius: 2 }}
                            >
                                View Approvals
                            </Button>
                        </Grid>
                        <Grid item>
                            <Button
                                variant="contained"
                                color="success"
                                onClick={() => navigate('/admin/enrollments')}
                                sx={{ borderRadius: 2 }}
                            >
                                Enroll Students
                            </Button>
                        </Grid>
                        <Grid item>
                            <Button
                                variant="outlined"
                                onClick={() => navigate('/admin/settings')}
                                sx={{ borderRadius: 2 }}
                            >
                                System Settings
                            </Button>
                        </Grid>
                    </Grid>
                </Box>
            </Container>
        </PageTransition>
    );
};

export default AdminDashboard;
