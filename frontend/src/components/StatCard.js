import React from 'react';
import { Paper, Typography } from '@mui/material';

// TODO: Implement statistics card component
// Used in dashboards to show key metrics

const StatCard = ({ title, value, icon, color = 'primary' }) => {
    return (
        <Paper sx={{ p: 3 }}>
            <Typography variant="h6" color="textSecondary" gutterBottom>
                {title}
            </Typography>
            <Typography variant="h3" color={color}>
                {value || '--'}
            </Typography>
        </Paper>
    );
};

export default StatCard;
