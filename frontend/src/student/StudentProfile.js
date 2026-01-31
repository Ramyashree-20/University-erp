import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Grid, Avatar, Box, Divider, CircularProgress } from '@mui/material';
import { Person, Email, Phone, School, Home } from '@mui/icons-material';
import api from '../utils/api';
import PageTransition from '../components/PageTransition';

const StudentProfile = () => {
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // Fetch user data which includes student profile
                const res = await api.get('/users/me/');
                setProfile(res.data);
            } catch (error) {
                console.error("Error fetching profile", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;
    if (!profile) return <Typography>Profile not found</Typography>;

    const studentDetails = profile.student_profile || {};

    return (
        <PageTransition>
            <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
                <Paper sx={{ p: 4, borderRadius: 3, position: 'relative', overflow: 'hidden' }}>
                    {/* Background decoration */}
                    <Box sx={{
                        position: 'absolute',
                        top: 0, left: 0, right: 0, height: 120,
                        background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)',
                        zIndex: 0
                    }} />

                    <Box position="relative" zIndex={1} display="flex" flexDirection="column" alignItems="center" mt={6}>
                        <Avatar sx={{ width: 100, height: 100, border: '4px solid white', boxShadow: 3, bgcolor: 'secondary.main', fontSize: 40 }}>
                            {profile.full_name[0]}
                        </Avatar>
                        <Typography variant="h4" fontWeight="bold" mt={2}>{profile.full_name}</Typography>
                        <Typography variant="subtitle1" color="textSecondary">{profile.email}</Typography>
                    </Box>

                    <Box mt={4}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>Academic Details</Typography>
                        <Divider sx={{ mb: 2 }} />
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={6}>
                                <Box display="flex" alignItems="center">
                                    <School color="primary" sx={{ mr: 2 }} />
                                    <Box>
                                        <Typography variant="caption" color="textSecondary">Enrollment Number</Typography>
                                        <Typography variant="body1" fontWeight="500">{studentDetails.enrollment_number || 'N/A'}</Typography>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Box display="flex" alignItems="center">
                                    <ClassIcon color="primary" sx={{ mr: 2 }} />
                                    <Box>
                                        <Typography variant="caption" color="textSecondary">Program</Typography>
                                        <Typography variant="body1" fontWeight="500" sx={{ textTransform: 'uppercase' }}>{studentDetails.program || 'N/A'}</Typography>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Box display="flex" alignItems="center">
                                    <CalendarIcon color="primary" sx={{ mr: 2 }} />
                                    <Box>
                                        <Typography variant="caption" color="textSecondary">Semester</Typography>
                                        <Typography variant="body1" fontWeight="500">{studentDetails.semester || 1}</Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>

                    <Box mt={4}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>Personal Information</Typography>
                        <Divider sx={{ mb: 2 }} />
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={6}>
                                <Box display="flex" alignItems="center">
                                    <Phone color="action" sx={{ mr: 2 }} />
                                    <Box>
                                        <Typography variant="caption" color="textSecondary">Phone</Typography>
                                        <Typography variant="body1">{profile.phone || 'N/A'}</Typography>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item xs={12} sm={12}>
                                <Box display="flex" alignItems="center">
                                    <Home color="action" sx={{ mr: 2 }} />
                                    <Box>
                                        <Typography variant="caption" color="textSecondary">Address</Typography>
                                        <Typography variant="body1">{studentDetails.address || 'N/A'}</Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                </Paper>
            </Container>
        </PageTransition>
    );
};

// Helper icons
const ClassIcon = (props) => <School {...props} />;
const CalendarIcon = (props) => <span {...props}>📅</span>;

export default StudentProfile;
