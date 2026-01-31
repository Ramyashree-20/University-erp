import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Container, Typography, Grid, Paper, Box, CircularProgress,
    Card, CardContent, Button, Divider, List, ListItem, ListItemText, Chip, Alert
} from '@mui/material';
import { MenuBook, People, Assessment, AssignmentTurnedIn } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import PageTransition from '../components/PageTransition';

const FacultyDashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const fetchFacultyData = async () => {
            try {
                setLoading(true);
                // Fetch courses taught by this faculty member
                if (user?.id) {
                    const res = await api.get(`/faculty/courses/?instructor=${user.id}`);
                    setCourses(res.data.results || (Array.isArray(res.data) ? res.data : []));
                } else {
                    const res = await api.get('/faculty/courses/');
                    setCourses(res.data.results || []);
                }
            } catch (error) {
                console.error("Error fetching faculty data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFacultyData();
    }, [user]);

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;

    return (
        <PageTransition>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', background: 'linear-gradient(45deg, #4F46E5, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Faculty Dashboard
                </Typography>
                <Typography variant="subtitle1" color="textSecondary" gutterBottom>
                    Welcome Professor {user?.full_name}
                </Typography>

                <Grid container spacing={3} sx={{ mt: 2 }}>
                    {/* Stats */}
                    <Grid item xs={12} sm={6} md={3}>
                        <Card sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #4F46E5 0%, #312E81 100%)', color: 'white' }}>
                            <CardContent>
                                <Box textAlign="center">
                                    <MenuBook sx={{ fontSize: 40, opacity: 0.8 }} />
                                    <Typography variant="h4" fontWeight="bold">{courses.length}</Typography>
                                    <Typography variant="body2" sx={{ opacity: 0.8 }}>Active Courses</Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Card sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)', color: 'white' }}>
                            <CardContent>
                                <Box textAlign="center">
                                    <People sx={{ fontSize: 40, opacity: 0.8 }} />
                                    <Typography variant="h4" fontWeight="bold">
                                        {courses.reduce((acc, curr) => acc + (curr.enrolled_count || 0), 0)}
                                    </Typography>
                                    <Typography variant="body2" sx={{ opacity: 0.8 }}>Total Students</Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Course List */}
                    <Grid item xs={12} md={8}>
                        <Paper sx={{ p: 2, borderRadius: 3 }}>
                            <Typography variant="h6" gutterBottom color="primary">My Courses</Typography>
                            <Divider sx={{ mb: 2 }} />
                            <List>
                                {courses.length > 0 ? courses.map((course) => (
                                    <ListItem
                                        key={course.id}
                                        divider
                                        secondaryAction={
                                            <Button variant="outlined" size="small" onClick={() => navigate(`/faculty/courses/${course.id}`)}>
                                                Manage
                                            </Button>
                                        }
                                    >
                                        <ListItemText
                                            primary={<Typography variant="subtitle1" fontWeight={600}>{course.code}: {course.name}</Typography>}
                                            secondary={`${course.program} | Semester ${course.semester}`}
                                        />
                                    </ListItem>
                                )) : (
                                    <ListItem><ListItemText primary="No courses assigned yet." /></ListItem>
                                )}
                            </List>
                        </Paper>
                    </Grid>

                    {/* Quick Actions */}
                    <Grid item xs={12} md={4}>
                        <Paper sx={{ p: 2, borderRadius: 3, bgcolor: '#F9FAFB' }} elevation={0} variant="outlined">
                            <Typography variant="h6" gutterBottom color="textPrimary">Quick Actions</Typography>
                            <Divider sx={{ mb: 2 }} />
                            <Box display="flex" flexDirection="column" gap={2}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    startIcon={<Assessment />}
                                    onClick={() => {
                                        if (courses.length > 0) navigate(`/faculty/courses/${courses[0].id}`, { state: { tab: 1 } });
                                    }}
                                    disabled={courses.length === 0}
                                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                                >
                                    Mark Attendance
                                </Button>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    color="secondary"
                                    startIcon={<AssignmentTurnedIn />}
                                    onClick={() => {
                                        if (courses.length > 0) navigate(`/faculty/courses/${courses[0].id}`, { state: { tab: 2 } });
                                    }}
                                    disabled={courses.length === 0}
                                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                                >
                                    Post Semester Grades
                                </Button>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </PageTransition>
    );
};

export default FacultyDashboard;
