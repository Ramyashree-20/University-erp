import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Grid, Paper, Box, CircularProgress,
    Card, CardContent, Divider, List, ListItem, ListItemText, Chip
} from '@mui/material';
import { School, Grade } from '@mui/icons-material'; // Removed unused icons
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import PageTransition from '../components/PageTransition';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [studentData, setStudentData] = useState(null);
    const [enrollments, setEnrollments] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                // Fetch student profile details from /users/me/
                const profileRes = await api.get('/users/me/');
                const userDetails = profileRes.data;

                let studentProfile = null;
                if (userDetails.student_id) {
                    const stRes = await api.get(`/users/students/${userDetails.student_id}/`);
                    studentProfile = stRes.data;
                    setStudentData({ ...userDetails, student_profile: studentProfile });
                } else {
                    setStudentData(userDetails);
                }

                const enrollRes = await api.get('/faculty/enrollments/');
                setEnrollments(enrollRes.data.results || []);

            } catch (error) {
                console.error("Error fetching student data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;

    return (
        <PageTransition>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', background: 'linear-gradient(45deg, #4F46E5, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Student Portal
                </Typography>
                <Typography variant="subtitle1" color="textSecondary" gutterBottom>
                    Welcome, {studentData?.full_name || user?.full_name} | Enrollment: {studentData?.student_profile?.enrollment_number || 'N/A'}
                </Typography>

                <Grid container spacing={3} sx={{ mt: 2 }}>
                    {/* Profile Summary */}
                    <Grid item xs={12} md={4}>
                        <Paper sx={{ p: 3, height: '100%', borderRadius: 3 }} elevation={2}>
                            <Typography variant="h6" gutterBottom color="primary">Academic Info</Typography>
                            <Divider sx={{ mb: 2 }} />
                            <Box mb={2}>
                                <Typography variant="caption" color="textSecondary" textTransform="uppercase">Program</Typography>
                                <Typography variant="body1" fontWeight={500}>{studentData?.student_profile?.program || 'Not Assigned'}</Typography>
                            </Box>
                            <Box mb={2}>
                                <Typography variant="caption" color="textSecondary" textTransform="uppercase">Current Semester</Typography>
                                <Typography variant="body1" fontWeight={500}>Semester {studentData?.student_profile?.semester || '1'}</Typography>
                            </Box>
                            <Box mb={2}>
                                <Typography variant="caption" color="textSecondary" textTransform="uppercase">Admission Date</Typography>
                                <Typography variant="body1" fontWeight={500}>{studentData?.student_profile?.admission_date || 'N/A'}</Typography>
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Course Stats */}
                    <Grid item xs={12} md={8}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <Card sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #4F46E5 0%, #312E81 100%)', color: 'white' }}>
                                    <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                                        <School sx={{ fontSize: 48, mr: 2, opacity: 0.8 }} />
                                        <Box>
                                            <Typography variant="h3" fontWeight="bold">{enrollments.length}</Typography>
                                            <Typography variant="body2" sx={{ opacity: 0.8 }}>Active Courses</Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Card sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)', color: 'white' }}>
                                    <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Grade sx={{ fontSize: 48, mr: 2, opacity: 0.8 }} />
                                        <Box>
                                            <Typography variant="h3" fontWeight="bold">--</Typography>
                                            <Typography variant="body2" sx={{ opacity: 0.8 }}>Current GPA</Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>

                        <Box mt={3}>
                            <Paper sx={{ p: 0, borderRadius: 3, overflow: 'hidden' }} elevation={2}>
                                <Box p={2} bgcolor="primary.main" color="white">
                                    <Typography variant="h6">My Current Enrollments</Typography>
                                </Box>
                                <List>
                                    {enrollments.length > 0 ? enrollments.map((enroll) => (
                                        <ListItem key={enroll.id} divider sx={{ '&:hover': { bgcolor: 'action.hover' } }}>
                                            <ListItemText
                                                primary={<Typography variant="subtitle1" fontWeight={600}>{enroll.course_name}</Typography>}
                                                secondary={`Code: ${enroll.course_code} | Status: ${enroll.status}`}
                                            />
                                            <Chip label={enroll.status} size="small" color={enroll.status === 'active' ? 'success' : 'default'} variant="outlined" />
                                        </ListItem>
                                    )) : (
                                        <ListItem><ListItemText primary="No active enrollments found." /></ListItem>
                                    )}
                                </List>
                            </Paper>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </PageTransition>
    );
};

export default StudentDashboard;
