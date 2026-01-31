import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Box, CircularProgress, Card, CardContent, Grid } from '@mui/material';
import api from '../utils/api';
import PageTransition from '../components/PageTransition';

const StudentFees = () => {
    const [loading, setLoading] = useState(true);
    const [payments, setPayments] = useState([]);
    const [stats, setStats] = useState({ totalPaid: 0, pending: 0 });

    useEffect(() => {
        const fetchData = async () => {
            try {
                // 1. Get Me to find student ID
                const meRes = await api.get('/users/me/');
                const studentId = meRes.data.student_id;

                if (studentId) {
                    // 2. Get Payments
                    const payRes = await api.get(`/finance/payments/?student=${studentId}`);
                    const paymentList = payRes.data.results || [];
                    setPayments(paymentList);

                    // Calc stats
                    const total = paymentList
                        .filter(p => p.status === 'completed')
                        .reduce((acc, curr) => acc + parseFloat(curr.amount), 0);

                    setStats({ totalPaid: total, pending: 0 }); // Todo: Fetch Invoice for pending
                }
            } catch (error) {
                console.error("Error fetching fee data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;

    return (
        <PageTransition>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">Fees & Payments</Typography>

                {/* Stats */}
                <Grid container spacing={3} mb={4}>
                    <Grid item xs={12} sm={6} md={4}>
                        <Card sx={{ bgcolor: '#059669', color: 'white', borderRadius: 2 }}>
                            <CardContent>
                                <Typography variant="h4" fontWeight="bold">₹{stats.totalPaid.toFixed(2)}</Typography>
                                <Typography variant="subtitle2">Total Fees Paid</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                <Paper sx={{ width: '100%', mb: 2, borderRadius: 3, overflow: 'hidden' }} elevation={2}>
                    <TableContainer>
                        <Table>
                            <TableHead sx={{ bgcolor: '#f8fafc' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Transaction ID</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Method</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Sem / Year</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Amount</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {payments.length > 0 ? payments.map((row) => (
                                    <TableRow key={row.id} hover>
                                        <TableCell>{new Date(row.payment_date).toLocaleDateString()}</TableCell>
                                        <TableCell sx={{ fontFamily: 'monospace' }}>{row.transaction_id}</TableCell>
                                        <TableCell sx={{ textTransform: 'capitalize' }}>{row.payment_method}</TableCell>
                                        <TableCell>Sem {row.semester} ({row.academic_year})</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>₹{row.amount}</TableCell>
                                        <TableCell>
                                            <Chip
                                                label={row.status}
                                                color={row.status === 'completed' ? 'success' : 'warning'}
                                                size="small"
                                                variant="outlined"
                                            />
                                        </TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center">No payment history found.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </Container>
        </PageTransition>
    );
};

export default StudentFees;
