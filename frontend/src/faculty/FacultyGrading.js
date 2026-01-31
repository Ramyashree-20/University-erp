import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardContent, CardActions, Button, Box, Chip, CircularProgress } from '@mui/material';
import { Grade } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import PageTransition from '../components/PageTransition';

const FacultyGrading = () => {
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
                <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">Student Grading</Typography>

                {courses.length > 0 ? (
                    <Grid container spacing={3}>
                        {courses.map((course) => (
                            <Grid item xs={12} sm={6} md={4} key={course.id}>
                                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, borderLeft: '5px solid #ec4899', boxShadow: 2 }}>
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Typography variant="overline" display="block" color="textSecondary">
                                            {course.course_code}
                                        </Typography>
                                        <Typography variant="h6" component="h2" gutterBottom fontWeight="bold">
                                            {course.name}
                                        </Typography>
                                        <Typography variant="body2" color="textSecondary" mb={2}>
                                            Manage grades for Semester {course.semester}
                                        </Typography>
                                    </CardContent>
                                    <CardActions>
                                        <Button
                                            variant="contained"
                                            color="secondary"
                                            startIcon={<Grade />}
                                            href={`/faculty/courses/${course.id}`} // Links to manager
                                            fullWidth
                                        >
                                            Enter Grades
                                        </Button>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                ) : (
                    <Typography>No courses found to grade.</Typography>
                )}
            </Container>
        </PageTransition>
    );
};

export default FacultyGrading;
