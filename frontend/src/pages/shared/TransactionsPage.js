import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip
} from '@mui/material';
import { Logout, ArrowBack } from '@mui/icons-material';
import { authService } from '../../services/authService';
import api from '../../services/api';

const TransactionsPage = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = authService.getCurrentUser();

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const response = await api.get('/payments/transactions');
      if (response.data.success) {
        setTransactions(response.data.data.transactions);
      }
    } catch (error) {
      console.error('Failed to load transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      completed: 'success',
      pending: 'warning',
      processing: 'info',
      failed: 'error',
      refunded: 'default'
    };
    return colors[status] || 'default';
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            My Transactions
          </Typography>
          <IconButton color="inherit" onClick={() => authService.logout()}>
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          {user?.role === 'farmer' ? 'Sales' : 'Purchases'}
        </Typography>

        {loading ? (
          <Typography>Loading transactions...</Typography>
        ) : transactions.length === 0 ? (
          <Paper sx={{ p: 3 }}>
            <Typography color="text.secondary">No transactions yet.</Typography>
          </Paper>
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Crop</TableCell>
                  <TableCell>{user?.role === 'farmer' ? 'Buyer' : 'Farmer'}</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Price/Unit</TableCell>
                  <TableCell>Total</TableCell>
                  <TableCell>Payment Status</TableCell>
                  <TableCell>Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.transaction_id}>
                    <TableCell>{transaction.transaction_id}</TableCell>
                    <TableCell>{transaction.listing?.crop_name}</TableCell>
                    <TableCell>
                      {user?.role === 'farmer' 
                        ? transaction.buyer?.name 
                        : transaction.farmer?.name}
                    </TableCell>
                    <TableCell>
                      {transaction.quantity} {transaction.listing?.quantity_unit || 'kg'}
                    </TableCell>
                    <TableCell>₹{transaction.price_per_unit}</TableCell>
                    <TableCell>₹{transaction.total_amount}</TableCell>
                    <TableCell>
                      <Chip
                        label={transaction.payment_status}
                        color={getStatusColor(transaction.payment_status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {new Date(transaction.created_at).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>
    </>
  );
};

export default TransactionsPage;

