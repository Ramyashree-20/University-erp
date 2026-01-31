import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Grid, Paper, Box, CircularProgress,
    Card, CardContent, Divider, Chip, Table, TableBody, TableCell, TableHead, TableRow, TableContainer,
    Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Select, FormControl, InputLabel
} from '@mui/material';
import { AccountBalance, Receipt, CardGiftcard, Add } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import api, { studentAPI } from '../utils/api';
import PageTransition from '../components/PageTransition';

const FinanceDashboard = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ revenue: 0, pending: 0, scholarships: 0 });
    const [payments, setPayments] = useState([]);
    const [students, setStudents] = useState([]);

    // Dialog State
    const [openDialog, setOpenDialog] = useState(false);
    const [formData, setFormData] = useState({
        student: '',
        amount: '',
        payment_method: 'cash',
        transaction_id: '',
        semester: '1',
        academic_year: '2024-25',
        status: 'completed'
    });

    useEffect(() => {
        fetchFinanceData();
        fetchStudents();
    }, []);

    const fetchFinanceData = async () => {
        try {
            setLoading(true);
            const paymentsRes = await api.get('/finance/payments/');
            const paymentList = paymentsRes.data.results || [];
            setPayments(paymentList);

            const totalRevenue = paymentList.reduce((acc, curr) => acc + parseFloat(curr.amount), 0);
            setStats({
                revenue: totalRevenue.toFixed(2),
                pending: 0,
                scholarships: 0
            });
        } catch (error) {
            console.error("Error fetching finance data", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchStudents = async () => {
        try {
            const res = await studentAPI.getStudents();
            setStudents(res.data.results || []);
        } catch (error) {
            console.error("Error fetching students", error);
        }
    };

    const handleCreatePayment = async () => {
        try {
            await api.post('/finance/payments/', formData);
            setOpenDialog(false);
            fetchFinanceData(); // Refresh list
            // Reset form
            setFormData({
                student: '',
                amount: '',
                payment_method: 'cash',
                transaction_id: '',
                semester: '1',
                academic_year: '2024-25',
                status: 'completed'
            });
        } catch (error) {
            alert("Error creating payment: " + (error.response?.data?.detail || error.message));
        }
    };

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;

    return (
        <PageTransition>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', background: 'linear-gradient(45deg, #059669, #047857)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Finance Dashboard
                </Typography>
                <Typography variant="subtitle1" color="textSecondary" gutterBottom>
                    Financial Overview | Officer: {user?.full_name}
                </Typography>

                <Grid container spacing={3} sx={{ mt: 2 }}>
                    {/* Stats Cards */}
                    <Grid item xs={12} sm={4}>
                        <Card sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #059669 0%, #047857 100%)', color: 'white' }}>
                            <CardContent>
                                <Box display="flex" alignItems="center" justifyContent="space-between">
                                    <Box>
                                        <Typography variant="h3" fontWeight="bold">₹{stats.revenue}</Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.9 }}>Total Revenue</Typography>
                                    </Box>
                                    <AccountBalance sx={{ fontSize: 48, opacity: 0.8 }} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Card sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #D97706 0%, #B45309 100%)', color: 'white' }}>
                            <CardContent>
                                <Box display="flex" alignItems="center" justifyContent="space-between">
                                    <Box>
                                        <Typography variant="h3" fontWeight="bold">--</Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.9 }}>Pending Dues</Typography>
                                    </Box>
                                    <Receipt sx={{ fontSize: 48, opacity: 0.8 }} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Card sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #0891B2 0%, #0E7490 100%)', color: 'white' }}>
                            <CardContent>
                                <Box display="flex" alignItems="center" justifyContent="space-between">
                                    <Box>
                                        <Typography variant="h3" fontWeight="bold">--</Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.9 }}>Scholarships</Typography>
                                    </Box>
                                    <CardGiftcard sx={{ fontSize: 48, opacity: 0.8 }} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Recent Payments Table */}
                    <Grid item xs={12}>
                        <Paper sx={{ p: 2, borderRadius: 3 }} elevation={2}>
                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                                <Typography variant="h6" color="primary" fontWeight="bold">Recent Fee Payments</Typography>
                                <Button
                                    variant="contained"
                                    startIcon={<Add />}
                                    onClick={() => setOpenDialog(true)}
                                    sx={{ borderRadius: 2 }}
                                >
                                    Record Payment
                                </Button>
                            </Box>
                            <Divider sx={{ mb: 2 }} />
                            <TableContainer>
                                <Table size="small">
                                    <TableHead sx={{ bgcolor: '#F3F4F6' }}>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 600 }}>Student</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Amount</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Method</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Transaction ID</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {payments.length > 0 ? payments.map((payment) => (
                                            <TableRow key={payment.id} hover>
                                                <TableCell>{payment.student_name}</TableCell>
                                                <TableCell fontWeight="bold">₹{payment.amount}</TableCell>
                                                <TableCell sx={{ textTransform: 'capitalize' }}>{payment.payment_method}</TableCell>
                                                <TableCell>{payment.transaction_id}</TableCell>
                                                <TableCell>{new Date(payment.payment_date).toLocaleDateString()}</TableCell>
                                                <TableCell>
                                                    <Chip label={payment.status} size="small" color="success" variant="outlined" />
                                                </TableCell>
                                            </TableRow>
                                        )) : (
                                            <TableRow>
                                                <TableCell colSpan={6} align="center">No payment records found.</TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>

            {/* Create Payment Dialog */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Record New Payment</DialogTitle>
                <DialogContent>
                    <Box component="form" sx={{ mt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Student</InputLabel>
                            <Select
                                value={formData.student}
                                label="Student"
                                onChange={(e) => setFormData({ ...formData, student: e.target.value })}
                            >
                                {students.map((st) => (
                                    <MenuItem key={st.id} value={st.id}>
                                        {st.enrollment_number} - {st.user.full_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <TextField
                            label="Amount (₹)"
                            type="number"
                            fullWidth
                            size="small"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        />
                        <TextField
                            label="Transaction ID"
                            fullWidth
                            size="small"
                            value={formData.transaction_id}
                            onChange={(e) => setFormData({ ...formData, transaction_id: e.target.value })}
                        />
                        <FormControl fullWidth size="small">
                            <InputLabel>Method</InputLabel>
                            <Select
                                value={formData.payment_method}
                                label="Method"
                                onChange={(e) => setFormData({ ...formData, payment_method: e.target.value })}
                            >
                                <MenuItem value="cash">Cash</MenuItem>
                                <MenuItem value="cheque">Cheque</MenuItem>
                                <MenuItem value="bank_transfer">Bank Transfer</MenuItem>
                                <MenuItem value="card">Card</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button onClick={handleCreatePayment} variant="contained">Save Record</Button>
                </DialogActions>
            </Dialog>
        </PageTransition>
    );
};

export default FinanceDashboard;
