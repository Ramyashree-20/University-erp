import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardContent, CardActions, Button, Box, Chip, CircularProgress, Paper } from '@mui/material';
import { ChromeReaderMode, People } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import PageTransition from '../components/PageTransition';

const FacultyCourses = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                if (user?.id) {
                    const res = await api.get(`/faculty/courses/?instructor=${user.id}`);
                    setCourses(res.data.results || []);
                }
            } catch (error) {
                console.error("Error fetching courses", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, [user]);

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;

    return (
        <PageTransition>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">My Courses</Typography>

                {courses.length > 0 ? (
                    <Grid container spacing={3}>
                        {courses.map((course) => (
                            <Grid item xs={12} sm={6} md={4} key={course.id}>
                                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, boxShadow: 3 }}>
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Typography variant="overline" display="block" color="textSecondary">
                                            {course.course_code}
                                        </Typography>
                                        <Typography variant="h6" component="h2" gutterBottom fontWeight="bold">
                                            {course.name}
                                        </Typography>
                                        <Chip label={`Sem ${course.semester}`} size="small" color="primary" variant="outlined" sx={{ mr: 1 }} />
                                        <Chip label={`${course.credits} Credits`} size="small" variant="outlined" />

                                        <Box mt={2} display="flex" alignItems="center" color="text.secondary">
                                            <People fontSize="small" sx={{ mr: 1 }} />
                                            <Typography variant="body2">Manage Enrollments</Typography>
                                        </Box>
                                    </CardContent>
                                    <CardActions>
                                        <Button size="small" color="primary" href={`/faculty/courses/${course.id}`}>Manage</Button>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                ) : (
                    <Paper sx={{ p: 4, textAlign: 'center' }}>
                        <Typography color="textSecondary">No courses assigned to you yet.</Typography>
                    </Paper>
                )}
            </Container>
        </PageTransition>
    );
};

export default FacultyCourses;
