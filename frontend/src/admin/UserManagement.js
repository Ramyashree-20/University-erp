import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Paper, Box, Button, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, Chip, IconButton,
    Dialog, DialogTitle, DialogContent, DialogActions, TextField,
    Select, MenuItem, FormControl, InputLabel, CircularProgress,
    Alert, Snackbar
} from '@mui/material';
import {
    Edit, Delete, CheckCircle, Cancel, Add
} from '@mui/icons-material';
import api from '../utils/api';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    useEffect(() => {
        fetchUsers();
        fetchRoles();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/users/users/');
            setUsers(response.data.results || response.data);
        } catch (error) {
            showSnackbar('Error fetching users', 'error');
        } finally {
            setLoading(false);
        }
    };

    const fetchRoles = async () => {
        try {
            const response = await api.get('/users/roles/');
            setRoles(response.data.results || response.data);
        } catch (error) {
            console.error('Error fetching roles:', error);
        }
    };

    const handleApprove = async (userId) => {
        try {
            await api.post(`/users/users/${userId}/approve/`);
            showSnackbar('User approved successfully!', 'success');
            fetchUsers();
        } catch (error) {
            showSnackbar('Error approving user', 'error');
        }
    };

    const handleDeactivate = async (userId) => {
        if (!window.confirm('Are you sure you want to deactivate this user?')) return;

        try {
            await api.post(`/users/users/${userId}/deactivate/`);
            showSnackbar('User deactivated successfully!', 'success');
            fetchUsers();
        } catch (error) {
            showSnackbar('Error deactivating user', 'error');
        }
    };

    const handleDelete = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;

        try {
            await api.delete(`/users/users/${userId}/`);
            showSnackbar('User deleted successfully!', 'success');
            fetchUsers();
        } catch (error) {
            showSnackbar('Error deleting user', 'error');
        }
    };

    const showSnackbar = (message, severity) => {
        setSnackbar({ open: true, message, severity });
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
                <CircularProgress />
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4">User Management</Typography>
                <Button
                    variant="contained"
                    color="primary"
                    startIcon={<Add />}
                    href="/admin/users/create"
                >
                    Create User
                </Button>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Role</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Approved</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.full_name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <Chip label={user.role_name} size="small" />
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={user.is_active ? 'Active' : 'Inactive'}
                                        color={user.is_active ? 'success' : 'default'}
                                        size="small"
                                    />
                                </TableCell>
                                <TableCell>
                                    {user.is_approved ? (
                                        <Chip label="Approved" color="success" size="small" />
                                    ) : (
                                        <Chip label="Pending" color="warning" size="small" />
                                    )}
                                </TableCell>
                                <TableCell align="right">
                                    {!user.is_approved && (
                                        <IconButton
                                            color="success"
                                            onClick={() => handleApprove(user.id)}
                                            title="Approve User"
                                        >
                                            <CheckCircle />
                                        </IconButton>
                                    )}
                                    {user.is_active && (
                                        <IconButton
                                            color="warning"
                                            onClick={() => handleDeactivate(user.id)}
                                            title="Deactivate User"
                                        >
                                            <Cancel />
                                        </IconButton>
                                    )}
                                    <IconButton
                                        color="error"
                                        onClick={() => handleDelete(user.id)}
                                        title="Delete User"
                                    >
                                        <Delete />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {users.length === 0 && (
                <Box mt={4} textAlign="center">
                    <Typography color="textSecondary">
                        No users found. Create your first user to get started.
                    </Typography>
                </Box>
            )}

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default UserManagement;
