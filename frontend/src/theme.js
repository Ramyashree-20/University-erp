import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#4F46E5', // Indigo 600
            light: '#818CF8',
            dark: '#3730A3',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#EC4899', // Pink 500
            light: '#F472B6',
            dark: '#DB2777',
            contrastText: '#ffffff',
        },
        background: {
            default: '#F3F4F6', // Gray 100
            paper: '#FFFFFF',
        },
        text: {
            primary: '#1F2937', // Gray 800
            secondary: '#4B5563', // Gray 600
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h4: {
            fontWeight: 700,
            letterSpacing: '-0.02em',
        },
        h6: {
            fontWeight: 600,
        },
        button: {
            textTransform: 'none', // Remove uppercase default
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 12, // Modern rounded corners
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: '8px',
                    padding: '8px 16px',
                    boxShadow: 'none',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                        transform: 'translateY(-1px)',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                    },
                },
                containedPrimary: {
                    background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
                elevation1: {
                    boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
                },
                elevation3: { // Used for Cards usually
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                }
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    overflow: 'visible', // For hover effects escaping bounds
                }
            }
        }
    },
});

export default theme;
