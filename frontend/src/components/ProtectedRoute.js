import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { CircularProgress, Box } from '@mui/material';

/**
 * ProtectedRoute component - Protects routes based on authentication and roles
 * @param {object} props - Component props
 * @param {React.Component} props.children - Child components to render
 * @param {string[]} props.allowedRoles - Array of allowed role names
 * @returns {React.Component} Protected route component
 */
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
    const { user, loading, isAuthenticated } = useAuth();

    // Show loading spinner while checking authentication
    if (loading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="100vh"
            >
                <CircularProgress />
            </Box>
        );
    }

    // Redirect to login if not authenticated
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Check if user's role is allowed
    if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role_name)) {
        return <Navigate to="/unauthorized" replace />;
    }

    // User is authenticated and has correct role
    return children;
};

export default ProtectedRoute;
