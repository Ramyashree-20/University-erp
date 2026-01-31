import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Paper, Box, CircularProgress,
    List, ListItem, ListItemText, ListItemAvatar,
    Avatar, IconButton, Button, Divider, Alert, Snackbar
} from '@mui/material';
import { CheckCircle, Cancel, Person } from '@mui/icons-material';
import api from '../utils/api';

const ApprovalQueue = () => {
    const [loading, setLoading] = useState(true);
    const [pendingUsers, setPendingUsers] = useState([]);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    useEffect(() => {
        fetchPendingUsers();
    }, []);

    const fetchPendingUsers = async () => {
        try {
            // Fetch users where is_approved=false
            const response = await api.get('/users/users/?is_approved=false');
            setPendingUsers(response.data.results || response.data);
        } catch (error) {
            console.error('Error fetching pending users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (userId) => {
        try {
            await api.patch(`/users/users/${userId}/`, { is_approved: true });
            setSnackbar({ open: true, message: 'User approved successfully!', severity: 'success' });
            // Remove from local list
            setPendingUsers(prev => prev.filter(user => user.id !== userId));
        } catch (error) {
            console.error('Error approving user:', error);
            setSnackbar({ open: true, message: 'Failed to approve user.', severity: 'error' });
        }
    };

    const handleReject = async (userId) => {
        if (!window.confirm("Are you sure you want to reject (delete) this user request?")) return;

        try {
            await api.delete(`/users/users/${userId}/`);
            setSnackbar({ open: true, message: 'User request rejected.', severity: 'info' });
            setPendingUsers(prev => prev.filter(user => user.id !== userId));
        } catch (error) {
            console.error('Error rejecting user:', error);
            setSnackbar({ open: true, message: 'Failed to reject user.', severity: 'error' });
        }
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" mt={4}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>Approval Queue</Typography>

            {pendingUsers.length === 0 ? (
                <Paper sx={{ p: 4, textAlign: 'center' }}>
                    <CheckCircle color="success" sx={{ fontSize: 60, mb: 2 }} />
                    <Typography variant="h6">All Caught Up!</Typography>
                    <Typography color="textSecondary">There are no pending approvals at the moment.</Typography>
                </Paper>
            ) : (
                <Paper sx={{ p: 2 }}>
                    <Typography variant="h6" gutterBottom sx={{ px: 2, pt: 2 }}>
                        Pending User Approvals ({pendingUsers.length})
                    </Typography>
                    <List>
                        {pendingUsers.map((user, index) => (
                            <React.Fragment key={user.id}>
                                <ListItem
                                    secondaryAction={
                                        <Box>
                                            <Button
                                                variant="contained"
                                                color="success"
                                                startIcon={<CheckCircle />}
                                                onClick={() => handleApprove(user.id)}
                                                sx={{ mr: 1 }}
                                            >
                                                Approve
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                color="error"
                                                startIcon={<Cancel />}
                                                onClick={() => handleReject(user.id)}
                                            >
                                                Reject
                                            </Button>
                                        </Box>
                                    }
                                >
                                    <ListItemAvatar>
                                        <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                            <Person />
                                        </Avatar>
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={
                                            <Typography variant="subtitle1" fontWeight="bold">
                                                {user.full_name || 'No Name'}
                                            </Typography>
                                        }
                                        secondary={
                                            <>
                                                <Typography component="span" variant="body2" color="textPrimary">
                                                    {user.email}
                                                </Typography>
                                                <br />
                                                <Typography component="span" variant="caption" color="textSecondary">
                                                    Role: {user.role_display_name || user.role_name || 'N/A'} | Date: {new Date(user.date_joined).toLocaleDateString()}
                                                </Typography>
                                            </>
                                        }
                                    />
                                </ListItem>
                                {index < pendingUsers.length - 1 && <Divider variant="inset" component="li" />}
                            </React.Fragment>
                        ))}
                    </List>
                </Paper>
            )}

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default ApprovalQueue;
