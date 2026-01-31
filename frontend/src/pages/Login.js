import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Paper, TextField, Button, Typography, Box,
    Alert, CircularProgress, MenuItem, Select,
    InputLabel, FormControl, Container
} from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { School, Person, Lock } from '@mui/icons-material';
import { ROLES } from '../utils/constants';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student'); // Default role
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, logout } = useAuth();
    const navigate = useNavigate();

    const roleOptions = [
        { value: ROLES.STUDENT, label: 'Student' },
        { value: ROLES.FACULTY_STAFF, label: 'Faculty' },
        { value: ROLES.ADMISSION_OFFICER, label: 'Admission Officer' },
        { value: ROLES.FINANCIAL_OFFICER, label: 'Financial Officer' },
        { value: ROLES.MAIN_ADMIN, label: 'Administrator' },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            // Attempt login
            const userData = await login(email, password);

            // Verify Role Match
            // userData.user.role_name should match selected role
            if (userData.user?.role_name !== role) {
                // If mismatch, logout immediately and show error
                await logout(); // Clear context/tokens
                setError(`Login successful, but this account is not authorized as ${roleOptions.find(r => r.value === role)?.label}. It is a ${userData.user?.role_name} account.`);
                setLoading(false);
                return;
            }

            // If match, navigate
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.detail || 'Login failed. Please check your credentials.');
        } finally {
            if (error) setLoading(false); // Only set false if error, otherwise we navigate
        }
    };

    return (
        <Box
            className="animated-gradient-bg"
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 2
            }}
        >
            <Container maxWidth="xs">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, type: "spring" }}
                >
                    <Paper
                        className="glass-card"
                        elevation={0}
                        sx={{
                            p: 4,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        >
                            <Box
                                sx={{
                                    bgcolor: 'primary.main',
                                    color: 'white',
                                    p: 2,
                                    borderRadius: '50%',
                                    mb: 2,
                                    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                                }}
                            >
                                <School fontSize="large" />
                            </Box>
                        </motion.div>

                        <Typography component="h1" variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: 'primary.main' }}>
                            University ERP
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                            Sign in to your account
                        </Typography>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                style={{ width: '100%' }}
                            >
                                <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
                                    {error}
                                </Alert>
                            </motion.div>
                        )}

                        <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>

                            {/* Role Selector */}
                            <FormControl fullWidth margin="normal" variant="outlined">
                                <InputLabel id="role-select-label">Select Role</InputLabel>
                                <Select
                                    labelId="role-select-label"
                                    value={role}
                                    label="Select Role"
                                    onChange={(e) => setRole(e.target.value)}
                                    sx={{ borderRadius: 2 }}
                                >
                                    {roleOptions.map((option) => (
                                        <MenuItem key={option.value} value={option.value}>
                                            {option.label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>

                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                id="email"
                                label="Email Address"
                                name="email"
                                autoComplete="email"
                                autoFocus
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                InputProps={{
                                    startAdornment: <Person color="action" sx={{ mr: 1 }} />,
                                }}
                                sx={{
                                    '& .MuiOutlinedInput-root': { borderRadius: 2 }
                                }}
                            />
                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                name="password"
                                label="Password"
                                type="password"
                                id="password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                InputProps={{
                                    startAdornment: <Lock color="action" sx={{ mr: 1 }} />,
                                }}
                                sx={{
                                    '& .MuiOutlinedInput-root': { borderRadius: 2 }
                                }}
                            />

                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                <Button
                                    type="submit"
                                    fullWidth
                                    variant="contained"
                                    size="large"
                                    sx={{ mt: 3, mb: 2, height: 48, borderRadius: 2, fontSize: '1rem' }}
                                    disabled={loading}
                                >
                                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
                                </Button>
                            </motion.div>

                        </Box>
                    </Paper>
                </motion.div>
            </Container>
        </Box>
    );
};

export default Login;
