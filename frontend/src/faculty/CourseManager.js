import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
    Container, Typography, Paper, Box, CircularProgress,
    Tabs, Tab, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Button, TextField, Snackbar, Alert,
    Radio, RadioGroup, FormControlLabel, FormControl, Grid, Divider
} from '@mui/material';
import { ArrowBack, Save, Update } from '@mui/icons-material';
import api from '../utils/api';

const CourseManager = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    // Determine initial tab from query param or router state if passed
    // But simplified: just default to 0. 
    // We can also check location.state later if needed for Quick Actions.

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [course, setCourse] = useState(null);
    const [enrollments, setEnrollments] = useState([]);
    const [grades, setGrades] = useState({}); // Map of enrollment_id -> grade object
    const [tabFor, setTabFor] = useState(0);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    // Attendance State
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceData, setAttendanceData] = useState({}); // Map of enrollment_id -> status

    useEffect(() => {
        if (location.state?.tab) {
            setTabFor(location.state.tab);
        }
        fetchCourseDetails();
    }, [courseId, location]);

    const fetchCourseDetails = async () => {
        try {
            setLoading(true);
            const courseRes = await api.get(`/faculty/courses/${courseId}/`);
            const enrollRes = await api.get(`/faculty/enrollments/?course=${courseId}`);

            // Fetch grades if possible - simplified: assume we fetch all grades for course
            // But standard ViewSet might filter by enrollment. 
            // Better: loop enrollments and fetch grades? No, too many requests.
            // Let's assume we can fetch grades for the course.
            // If not, we might fail to show existing grades. 
            // For now, let's just focus on saving new ones or rely on Enrollment to have nested grades?
            // EnrollmentSerializer usually doesn't nest grades by default.

            // Let's rely on fresh data.
            setCourse(courseRes.data);
            setEnrollments(enrollRes.data.results || []);

            // logic to initialize attendance
            const initialAttendance = {};
            (enrollRes.data.results || []).forEach(e => {
                initialAttendance[e.id] = 'present';
            });
            setAttendanceData(initialAttendance);

        } catch (error) {
            console.error("Error fetching course data", error);
            showSnackbar("Error fetching data", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleTabChange = (event, newValue) => {
        setTabFor(newValue);
    };

    const showSnackbar = (message, severity) => {
        setSnackbar({ open: true, message, severity });
    };

    // --- ATTENDANCE LOGIC ---
    const handleAttendanceChange = (enrollmentId, status) => {
        setAttendanceData(prev => ({ ...prev, [enrollmentId]: status }));
    };

    const submitAttendance = async () => {
        setSubmitting(true);
        let successCount = 0;
        let failCount = 0;

        // Iterate and post one by one (simplest for now without bulk API)
        for (const enrollmentId of Object.keys(attendanceData)) {
            try {
                const payload = {
                    enrollment: enrollmentId,
                    date: attendanceDate,
                    status: attendanceData[enrollmentId]
                };
                await api.post('/faculty/attendance/', payload);
                successCount++;
            } catch (error) {
                // If 400, maybe duplicate?
                console.warn(`Failed for ${enrollmentId}`, error);
                failCount++;
            }
        }
        setSubmitting(false);
        if (successCount > 0) {
            showSnackbar(`Attendance marked for ${successCount} students.`, "success");
        } else if (failCount > 0) {
            showSnackbar("Failed to mark attendance. Duplicates?", "error");
        }
    };

    // --- GRADING LOGIC ---
    const handleGradeInput = (enrollmentId, field, value) => {
        setGrades(prev => ({
            ...prev,
            [enrollmentId]: {
                ...prev[enrollmentId],
                [field]: value
            }
        }));
    };

    const submitGrades = async () => {
        setSubmitting(true);
        let successCount = 0;

        // This is tricky: Create new Grade or Update?
        // We really need to know if a Grade Record exists.
        // For this MVP, let's assume we try to CREATE. If it fails, we show error.
        // Ideal: Access "Grade" ID if exists.

        for (const enrollmentId of Object.keys(grades)) {
            const data = grades[enrollmentId];
            if (!data) continue;

            try {
                const payload = {
                    enrollment: enrollmentId,
                    midterm_marks: data.midterm_marks,
                    final_marks: data.final_marks
                };
                await api.post('/faculty/grades/', payload);
                successCount++;
            } catch (error) {
                console.error(error);
            }
        }
        setSubmitting(false);
        if (successCount > 0) {
            showSnackbar(`Grades saved for ${successCount} students.`, "success");
        } else {
            showSnackbar("No new grades saved or errors occurred.", "warning");
        }
    };


    if (loading) return <Box p={5} display="flex" justifyContent="center"><CircularProgress /></Box>;

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Button startIcon={<ArrowBack />} onClick={() => navigate('/faculty/dashboard')} sx={{ mb: 2 }}>
                Back to Dashboard
            </Button>

            <Typography variant="h4" gutterBottom>{course?.code}: {course?.name}</Typography>
            <Typography variant="subtitle1" color="textSecondary" paragraph>
                {course?.program} | Semester {course?.semester} | {enrollments.length} Students Enrolled
            </Typography>

            <Paper sx={{ width: '100%', mb: 2 }}>
                <Tabs value={tabFor} onChange={handleTabChange} indicatorColor="primary" textColor="primary">
                    <Tab label="Enrolled Students" />
                    <Tab label="Attendance" />
                    <Tab label="Grades" />
                </Tabs>
            </Paper>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
            </Snackbar>

            {/* Tab 0: Students List */}
            {tabFor === 0 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Enrollment No</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Enrollment Date</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {enrollments.map((row) => (
                                <TableRow key={row.id}>
                                    <TableCell>{row.student_enrollment_number || 'N/A'}</TableCell>
                                    <TableCell>{row.student_name || 'Unknown'}</TableCell>
                                    <TableCell>{row.status}</TableCell>
                                    {/* Fix: Use enrollment_date and handle undefined */}
                                    <TableCell>
                                        {row.enrollment_date ? new Date(row.enrollment_date).toLocaleDateString() : 'N/A'}
                                    </TableCell>
                                </TableRow>
                            ))}
                            {enrollments.length === 0 && (
                                <TableRow><TableCell colSpan={4} align="center">No students enrolled yet.</TableCell></TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {/* Tab 1: Attendance */}
            {tabFor === 1 && (
                <Paper sx={{ p: 4 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                        <Typography variant="h6">Mark Attendance</Typography>
                        <TextField
                            type="date"
                            label="Date"
                            value={attendanceDate}
                            onChange={(e) => setAttendanceDate(e.target.value)}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Box>
                    <Divider sx={{ mb: 2 }} />
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Student</TableCell>
                                <TableCell>Status</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {enrollments.map((row) => (
                                <TableRow key={row.id}>
                                    <TableCell>{row.student_name} ({row.student_enrollment_number})</TableCell>
                                    <TableCell>
                                        <FormControl component="fieldset">
                                            <RadioGroup
                                                row
                                                value={attendanceData[row.id] || 'present'}
                                                onChange={(e) => handleAttendanceChange(row.id, e.target.value)}
                                            >
                                                <FormControlLabel value="present" control={<Radio color="success" />} label="Present" />
                                                <FormControlLabel value="absent" control={<Radio color="error" />} label="Absent" />
                                                <FormControlLabel value="late" control={<Radio color="warning" />} label="Late" />
                                                <FormControlLabel value="excused" control={<Radio color="default" />} label="Excused" />
                                            </RadioGroup>
                                        </FormControl>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <Box mt={3} display="flex" justifyContent="flex-end">
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={submitting ? <CircularProgress size={20} color="inherit" /> : <Save />}
                            onClick={submitAttendance}
                            disabled={submitting || enrollments.length === 0}
                        >
                            Save Attendance
                        </Button>
                    </Box>
                </Paper>
            )}

            {/* Tab 2: Grades */}
            {tabFor === 2 && (
                <Paper sx={{ p: 4 }}>
                    <Box mb={3}>
                        <Typography variant="h6">Enter Grades</Typography>
                        <Typography variant="body2" color="textSecondary">
                            Enter marks out of 100. Total will be calculated automatically (40% Mid + 60% Final).
                        </Typography>
                    </Box>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Student</TableCell>
                                    <TableCell>Midterm (100)</TableCell>
                                    <TableCell>Final (100)</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {enrollments.map((row) => (
                                    <TableRow key={row.id}>
                                        <TableCell>{row.student_name}</TableCell>
                                        <TableCell>
                                            <TextField
                                                type="number"
                                                size="small"
                                                placeholder="0-100"
                                                onChange={(e) => handleGradeInput(row.id, 'midterm_marks', e.target.value)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <TextField
                                                type="number"
                                                size="small"
                                                placeholder="0-100"
                                                onChange={(e) => handleGradeInput(row.id, 'final_marks', e.target.value)}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <Box mt={3} display="flex" justifyContent="flex-end">
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={submitting ? <CircularProgress size={20} color="inherit" /> : <Save />}
                            onClick={submitGrades}
                            disabled={submitting || enrollments.length === 0}
                        >
                            Save Grades
                        </Button>
                    </Box>
                </Paper>
            )}

        </Container>
    );
};

export default CourseManager;
