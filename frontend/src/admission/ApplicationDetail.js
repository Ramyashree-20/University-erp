import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Container, Typography, Paper, Grid, Box, CircularProgress,
    Button, Chip, Divider, TextField, Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import { CheckCircle, Cancel, ArrowBack, Pending } from '@mui/icons-material';
import api from '../utils/api';
import PageTransition from '../components/PageTransition';

const ApplicationDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [application, setApplication] = useState(null);
    const [openRejectDialog, setOpenRejectDialog] = useState(false);
    const [rejectReason, setRejectReason] = useState('');

    useEffect(() => {
        const fetchApplication = async () => {
            try {
                const res = await api.get(`/admission/applications/${id}/`);
                setApplication(res.data);
            } catch (error) {
                console.error("Error fetching application", error);
            } finally {
                setLoading(false);
            }
        };
        fetchApplication();
    }, [id]);

    const handleAction = async (action) => {
        try {
            setLoading(true);
            if (action === 'approve') {
                await api.post(`/admission/applications/${id}/approve/`);
            } else if (action === 'reject') {
                await api.post(`/admission/applications/${id}/reject/`, { remarks: rejectReason });
                setOpenRejectDialog(false);
            } else if (action === 'review') {
                await api.post(`/admission/applications/${id}/set_under_review/`);
            }
            // Refresh data
            const res = await api.get(`/admission/applications/${id}/`);
            setApplication(res.data);
        } catch (error) {
            alert("Error processing action: " + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;
    if (!application) return <Typography>Application not found</Typography>;

    return (
        <PageTransition>
            <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
                <Button startIcon={<ArrowBack />} onClick={() => navigate('/admission/dashboard')} sx={{ mb: 2 }}>
                    Back to Dashboard
                </Button>

                <Paper sx={{ p: 4, borderRadius: 3 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <Typography variant="h4" fontWeight="bold">Application Details</Typography>
                        <Chip
                            label={application.status_display || application.status}
                            color={
                                application.status === 'approved' ? 'success' :
                                    application.status === 'rejected' ? 'error' :
                                        application.status === 'under_review' ? 'info' : 'warning'
                            }
                            sx={{ fontSize: '1rem', px: 1 }}
                        />
                    </Box>
                    <Divider sx={{ mb: 3 }} />

                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <Typography variant="subtitle2" color="textSecondary">Applicant Name</Typography>
                            <Typography variant="h6">{application.applicant_name}</Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Typography variant="subtitle2" color="textSecondary">Program Applied</Typography>
                            <Typography variant="h6">{application.program_display || application.program}</Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Typography variant="subtitle2" color="textSecondary">Email</Typography>
                            <Typography variant="body1">{application.email}</Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Typography variant="subtitle2" color="textSecondary">Phone</Typography>
                            <Typography variant="body1">{application.phone}</Typography>
                        </Grid>
                        <Grid item xs={12}>
                            <Typography variant="subtitle2" color="textSecondary">Previous Qualification</Typography>
                            <Typography variant="body1">
                                {application.previous_qualification} from {application.previous_institution} ({application.previous_percentage}%)
                            </Typography>
                        </Grid>
                        <Grid item xs={12}>
                            <Typography variant="subtitle2" color="textSecondary">Address</Typography>
                            <Typography variant="body1">{application.address}</Typography>
                        </Grid>
                    </Grid>

                    <Box mt={4} display="flex" gap={2} justifyContent="flex-end">
                        {application.status !== 'approved' && application.status !== 'rejected' && (
                            <>
                                {application.status === 'pending' && (
                                    <Button
                                        variant="outlined"
                                        startIcon={<Pending />}
                                        onClick={() => handleAction('review')}
                                    >
                                        Mark as Reviewing
                                    </Button>
                                )}
                                <Button
                                    variant="contained"
                                    color="error"
                                    startIcon={<Cancel />}
                                    onClick={() => setOpenRejectDialog(true)}
                                >
                                    Reject
                                </Button>
                                <Button
                                    variant="contained"
                                    color="success"
                                    startIcon={<CheckCircle />}
                                    onClick={() => handleAction('approve')}
                                >
                                    Approve & Enroll
                                </Button>
                            </>
                        )}
                    </Box>

                    {application.student_created && (
                        <Box mt={2}>
                            <Chip label="Student Account Created" color="success" variant="outlined" />
                        </Box>
                    )}
                </Paper>
            </Container>

            {/* Reject Dialog */}
            <Dialog open={openRejectDialog} onClose={() => setOpenRejectDialog(false)}>
                <DialogTitle>Reject Application</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Reason for Rejection"
                        fullWidth
                        multiline
                        rows={3}
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenRejectDialog(false)}>Cancel</Button>
                    <Button onClick={() => handleAction('reject')} color="error">Confirm Reject</Button>
                </DialogActions>
            </Dialog>
        </PageTransition>
    );
};

export default ApplicationDetail;
