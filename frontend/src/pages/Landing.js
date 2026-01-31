import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// TODO: Implement Landing page with:
// - Hero section
// - Features overview
// - Call to action
// - Footer

const Landing = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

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
                <Typography variant="h2" gutterBottom>
                    University ERP System
                </Typography>
                <Typography variant="h5" color="textSecondary" paragraph>
                    Comprehensive Enterprise Resource Planning for Universities
                </Typography>
                <Box mt={4}>
                    {isAuthenticated ? (
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={() => navigate('/dashboard')}
                        >
                            Go to Dashboard
                        </Button>
                    ) : (
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={() => navigate('/login')}
                        >
                            Login
                        </Button>
                    )}
                </Box>
            </Box>
        </Container>
    );
};

export default Landing;
