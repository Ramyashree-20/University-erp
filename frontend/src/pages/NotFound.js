import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Error as ErrorIcon } from '@mui/icons-material';

const NotFound = () => {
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
                <Typography variant="h1" color="primary" sx={{ fontSize: 120, fontWeight: 'bold' }}>
                    404
                </Typography>
                <Typography variant="h4" gutterBottom>
                    Page Not Found
                </Typography>
                <Typography variant="h6" color="textSecondary" paragraph>
                    The page you're looking for doesn't exist.
                </Typography>
                <Box mt={3}>
                    <Button variant="contained" color="primary" onClick={() => navigate('/')}>
                        Go Home
                    </Button>
                </Box>
            </Box>
        </Container>
    );
};

export default NotFound;
