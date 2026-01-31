import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Box, CircularProgress } from '@mui/material';
import api from '../utils/api';
import PageTransition from '../components/PageTransition';

const StudentCourses = () => {
    const [loading, setLoading] = useState(true);
    const [enrollments, setEnrollments] = useState([]);

    useEffect(() => {
        const fetchEnrollments = async () => {
            try {
                const res = await api.get('/faculty/enrollments/');
                setEnrollments(res.data.results || []);
            } catch (error) {
                console.error("Error fetching enrollments", error);
            } finally {
                setLoading(false);
            }
        };
        fetchEnrollments();
    }, []);

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;

    return (
        <PageTransition>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">My Courses</Typography>

                <Paper sx={{ width: '100%', mb: 2, borderRadius: 3, overflow: 'hidden' }} elevation={2}>
                    <TableContainer>
                        <Table>
                            <TableHead sx={{ bgcolor: '#f8fafc' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 600 }}>Course Code</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Course Name</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Professor</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Credits</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Enrollment Date</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {enrollments.length > 0 ? enrollments.map((row) => (
                                    <TableRow key={row.id} hover>
                                        <TableCell>{row.course_code}</TableCell>
                                        <TableCell sx={{ fontWeight: 500 }}>{row.course_name}</TableCell>
                                        <TableCell>{row.professor_name || 'TBA'}</TableCell>
                                        <TableCell>{row.credits || 3}</TableCell>
                                        <TableCell>{new Date(row.enrollment_date).toLocaleDateString()}</TableCell>
                                        <TableCell>
                                            <Chip label={row.status || 'Active'} color="success" size="small" variant="outlined" />
                                        </TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center">You are not enrolled in any courses yet.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </Container>
        </PageTransition>
    );
};

export default StudentCourses;
