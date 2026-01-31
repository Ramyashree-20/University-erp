import React, { useState } from 'react';
import {
    Container, Typography, Paper, Box, Grid, Switch,
    FormControlLabel, Button, TextField, Divider, Alert
} from '@mui/material';
import { Save, RestartAlt, School } from '@mui/icons-material';

const SystemSettings = () => {
    const [settings, setSettings] = useState({
        universityName: 'University ERP',
        currentYear: '2024-25',
        admissionsOpen: true,
        maintenanceMode: false,
        allowStudentLogin: true
    });

    const [saved, setSaved] = useState(false);

    const handleChange = (e) => {
        const { name, value, checked, type } = e.target;
        setSettings({
            ...settings,
            [name]: type === 'checkbox' ? checked : value
        });
        setSaved(false);
    };

    const handleSave = () => {
        // In a real app, this would send an API call to save config to backend
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <Container maxWidth="lg" sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>System Settings</Typography>
            <Typography variant="subtitle1" color="textSecondary" sx={{ mb: 3 }}>
                Global configuration for the University ERP
            </Typography>

            {saved && <Alert severity="success" sx={{ mb: 2 }}>Settings saved successfully!</Alert>}

            <Grid container spacing={3}>
                {/* General Settings */}
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3 }}>
                        <Box display="flex" alignItems="center" mb={2}>
                            <School color="primary" sx={{ mr: 1 }} />
                            <Typography variant="h6">Academic Configuration</Typography>
                        </Box>
                        <Divider sx={{ mb: 2 }} />

                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="University Name"
                                    name="universityName"
                                    value={settings.universityName}
                                    onChange={handleChange}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Current Academic Year"
                                    name="currentYear"
                                    value={settings.currentYear}
                                    onChange={handleChange}
                                    helperText="Format: YYYY-YY"
                                />
                            </Grid>
                        </Grid>
                    </Paper>
                </Grid>

                {/* Toggles */}
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3 }}>
                        <Box display="flex" alignItems="center" mb={2}>
                            <RestartAlt color="secondary" sx={{ mr: 1 }} />
                            <Typography variant="h6">System Controls</Typography>
                        </Box>
                        <Divider sx={{ mb: 2 }} />

                        <Box display="flex" flexDirection="column" gap={2}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={settings.admissionsOpen}
                                        onChange={handleChange}
                                        name="admissionsOpen"
                                        color="success"
                                    />
                                }
                                label="Admissions Open (Accepting New Applications)"
                            />

                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={settings.allowStudentLogin}
                                        onChange={handleChange}
                                        name="allowStudentLogin"
                                        color="primary"
                                    />
                                }
                                label="Allow Student Portal Login"
                            />

                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={settings.maintenanceMode}
                                        onChange={handleChange}
                                        name="maintenanceMode"
                                        color="error"
                                    />
                                }
                                label="Maintenance Mode (Block All Access)"
                            />
                        </Box>
                    </Paper>
                </Grid>

                {/* Actions */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 2, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button variant="outlined" color="primary">Reset Defaults</Button>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<Save />}
                            onClick={handleSave}
                        >
                            Save Configuration
                        </Button>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default SystemSettings;
