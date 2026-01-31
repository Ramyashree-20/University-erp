import React from 'react';
import { CircularProgress, Box } from '@mui/material';

/**
 * LoadingSpinner component - Shows a centered loading spinner
 * @param {object} props - Component props
 * @param {string} props.size - Size of the spinner (small, medium, large)
 * @param {boolean} props.fullScreen - Whether to show fullscreen
 * @returns {React.Component} Loading spinner
 */
const LoadingSpinner = ({ size = 'medium', fullScreen = false }) => {
    const sizeMap = {
        small: 24,
        medium: 40,
        large: 60,
    };

    const spinnerSize = sizeMap[size] || 40;

    if (fullScreen) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="100vh"
            >
                <CircularProgress size={spinnerSize} />
            </Box>
        );
    }

    return (
        <Box display="flex" justifyContent="center" alignItems="center" p={3}>
            <CircularProgress size={spinnerSize} />
        </Box>
    );
};

export default LoadingSpinner;
