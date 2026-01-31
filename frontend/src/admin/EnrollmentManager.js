import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Paper, Box, Grid, TextField, Button,
    MenuItem, FormControl, InputLabel, Select, Alert, CircularProgress,
    Autocomplete
} from '@mui/material';
import { PersonAdd } from '@mui/icons-material';
import api from '../utils/api';

const EnrollmentManager = () => {
    const [loading, setLoading] = useState(false);
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        fetchStudentsDirectly();
        fetchCourses();
    }, []);

    const fetchStudentsDirectly = async () => {
        try {
            // Fetching /users/students/
            console.log("Fetching students...");
            const res = await api.get('/users/students/');
            console.log("Students API Response:", res.data);
            const data = res.data.results || res.data;
            setStudents(Array.isArray(data) ? data : []);
            if (!data || (Array.isArray(data) && data.length === 0)) {
                setErrorMsg("Warning: No students found in the database.");
            }
        } catch (e) {
            console.error("Could not fetch students directly", e);
            setErrorMsg("Error loading students: " + e.message);
        }
    };

    const fetchCourses = async () => {
        try {
            const res = await api.get('/faculty/courses/');
            setCourses(res.data.results || res.data);
        } catch (e) {
            console.error("Error fetching courses", e);
        }
    }

    const handleEnroll = async () => {
        if (!selectedStudent || !selectedCourse) {
            setErrorMsg("Please select both student and course.");
            return;
        }
        setLoading(true);
        setErrorMsg('');
        setSuccessMsg('');

        try {
            const enrollmentData = {
                student: selectedStudent.id, // Student ID (PK of Student model)
                course: selectedCourse,
                status: 'active'
            };

            await api.post('/faculty/enrollments/', enrollmentData);
            setSuccessMsg(`Successfully enrolled ${selectedStudent.user?.full_name} into course!`);

        } catch (error) {
            console.error("Enrollment failed", error);
            setErrorMsg("Failed to enroll. " + (error.response?.data?.detail || JSON.stringify(error.response?.data)));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>Enrollment Manager</Typography>
            <Paper sx={{ p: 4 }}>
                <Box mb={3}>
                    <Alert severity="info" sx={{ mb: 2 }}>
                        Manually enroll a student into a course. This will instantly appear on the Faculty Dashboard.
                    </Alert>
                    <Alert severity="info">
                        Debug: Students Loaded = {students.length}, Courses Loaded = {courses.length}
                    </Alert>
                </Box>

                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <Autocomplete
                            options={students}
                            getOptionLabel={(option) => {
                                const name = option.user?.full_name || 'No Name';
                                const userEmail = option.user?.username || option.user?.email || '';
                                return `${name} (${userEmail}) - ${option.enrollment_number}`;
                            }}
                            onChange={(event, newValue) => setSelectedStudent(newValue)}
                            renderInput={(params) => <TextField {...params} label="Select Student" variant="outlined" />}
                            noOptionsText="No students available"
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <FormControl fullWidth>
                            <InputLabel>Select Course</InputLabel>
                            <Select
                                value={selectedCourse}
                                label="Select Course"
                                onChange={(e) => setSelectedCourse(e.target.value)}
                            >
                                {courses.map((course) => (
                                    <MenuItem key={course.id} value={course.id}>
                                        {course.code} - {course.name} (Sem {course.semester})
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid item xs={12}>
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            startIcon={loading ? <CircularProgress size={20} /> : <PersonAdd />}
                            onClick={handleEnroll}
                            disabled={loading}
                            fullWidth
                        >
                            Enroll Student
                        </Button>
                    </Grid>
                </Grid>

                {successMsg && (
                    <Box mt={2}>
                        <Alert severity="success">{successMsg}</Alert>
                    </Box>
                )}
                {errorMsg && (
                    <Box mt={2}>
                        <Alert severity="error">{errorMsg}</Alert>
                    </Box>
                )}
            </Paper>
        </Container>
    );
};

export default EnrollmentManager;
