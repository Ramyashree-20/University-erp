import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Grid, Paper, Box, CircularProgress,
    Card, CardContent, Button, Divider, List, ListItem, ListItemText, Chip
} from '@mui/material';
import { Description, PendingActions, CheckCircle } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import PageTransition from '../components/PageTransition';

const AdmissionDashboard = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                setLoading(true);
                const res = await api.get('/admission/applications/');
                setApplications(res.data.results || []);
            } catch (error) {
                console.error("Error fetching applications", error);
            } finally {
                setLoading(false);
            }
        };
        fetchApplications();
    }, []);

    const stats = {
        pending: applications.filter(a => a.status === 'pending').length,
        reviewing: applications.filter(a => a.status === 'under_review').length,
        approved: applications.filter(a => a.status === 'approved').length
    };

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;

    return (
        <PageTransition>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', background: 'linear-gradient(45deg, #F59E0B, #D97706)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Admission Management
                </Typography>
                <Typography variant="subtitle1" color="textSecondary" gutterBottom>
                    Welcome, {user?.full_name}
                </Typography>

                <Grid container spacing={3} sx={{ mt: 2 }}>
                    <Grid item xs={12} sm={4}>
                        <Card sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)', color: 'white' }}>
                            <CardContent>
                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography variant="h3" fontWeight="bold">{stats.pending}</Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.9 }}>New Applications</Typography>
                                    </Box>
                                    <PendingActions sx={{ fontSize: 48, opacity: 0.8 }} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Card sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)', color: 'white' }}>
                            <CardContent>
                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography variant="h3" fontWeight="bold">{stats.reviewing}</Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.9 }}>Under Review</Typography>
                                    </Box>
                                    <Description sx={{ fontSize: 48, opacity: 0.8 }} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Card sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)', color: 'white' }}>
                            <CardContent>
                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography variant="h3" fontWeight="bold">{stats.approved}</Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.9 }}>Approved Students</Typography>
                                    </Box>
                                    <CheckCircle sx={{ fontSize: 48, opacity: 0.8 }} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12}>
                        <Paper sx={{ p: 2, borderRadius: 3 }} elevation={2}>
                            <Typography variant="h6" gutterBottom color="primary">Recent Applications</Typography>
                            <Divider sx={{ mb: 2 }} />
                            <List>
                                {applications.length > 0 ? applications.slice(0, 10).map((app) => (
                                    <ListItem
                                        key={app.id}
                                        divider
                                        secondaryAction={
                                            <Button variant="outlined" size="small" href={`/admission/applications/${app.id}`} sx={{ borderRadius: 2 }}>
                                                Review
                                            </Button>
                                        }
                                        sx={{ '&:hover': { bgcolor: 'action.hover' } }}
                                    >
                                        <ListItemText
                                            primary={<Typography fontWeight={500}>{app.applicant_name}</Typography>}
                                            secondary={`${app.program_display} | Applied: ${new Date(app.application_date).toLocaleDateString()}`}
                                        />
                                        <Chip
                                            label={app.status_display}
                                            size="small"
                                            color={app.status === 'approved' ? 'success' : app.status === 'pending' ? 'warning' : 'info'}
                                            sx={{ mr: 2, borderRadius: 1 }}
                                        />
                                    </ListItem>
                                )) : (
                                    <ListItem><ListItemText primary="No applications found." /></ListItem>
                                )}
                            </List>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </PageTransition>
    );
};

export default AdmissionDashboard;
