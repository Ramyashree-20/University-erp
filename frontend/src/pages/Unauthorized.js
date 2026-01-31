import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Lock as LockIcon } from '@mui/icons-material';

const Unauthorized = () => {
    const navigate = useNavigate();

    return (
        <Container>
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                minHeight="100vh"
                textAlign="center"
            >
                <LockIcon sx={{ fontSize: 100, color: 'error.main', mb: 2 }} />
                <Typography variant="h3" gutterBottom>
                    403 - Unauthorized
                </Typography>
                <Typography variant="h6" color="textSecondary" paragraph>
                    You don't have permission to access this page.
                </Typography>
                <Box mt={3}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() => navigate(-1)}
                        sx={{ mr: 2 }}
                    >
                        Go Back
                    </Button>
                    <Button variant="outlined" onClick={() => navigate('/dashboard')}>
                        Dashboard
                    </Button>
                </Box>
            </Box>
        </Container>
    );
};

export default Unauthorized;
