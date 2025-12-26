import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  TextField,
  Alert,
  AppBar,
  Toolbar,
  IconButton,
  Card,
  CardContent,
  Grid
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import api from '../../services/api';
import { listingService } from '../../services/listingService';

const PaymentPage = () => {
  const { listing_id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [paymentData, setPaymentData] = useState(null);

  useEffect(() => {
    loadListing();
    if (location.state?.quantity) {
      setQuantity(location.state.quantity);
    }
  }, [listing_id]);

  const loadListing = async () => {
    try {
      const response = await listingService.getListingById(listing_id);
      if (response.success) {
        setListing(response.data.listing);
      }
    } catch (error) {
      setError('Failed to load listing');
    }
  };

  const handleCreateOrder = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/payments/create-order', {
        listing_id: parseInt(listing_id),
        quantity: parseFloat(quantity)
      });

      if (response.data.success) {
        setPaymentData(response.data.data);
        // Initialize Razorpay
        loadRazorpayScript(response.data.data);
      } else {
        setError(response.data.message || 'Failed to create payment order');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create payment order');
    } finally {
      setLoading(false);
    }
  };

  const loadRazorpayScript = (orderData) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => {
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Krishi Marketplace',
        description: `Payment for ${listing?.crop_name}`,
        order_id: orderData.order_id,
        handler: async function (response) {
          // Verify payment
          try {
            const verifyResponse = await api.post('/payments/verify', {
              order_id: response.razorpay_order_id,
              payment_id: response.razorpay_payment_id,
              signature: response.razorpay_signature,
              transaction_id: orderData.transaction_id
            });

            if (verifyResponse.data.success) {
              alert('Payment successful!');
              navigate('/buyer/dashboard');
            } else {
              alert('Payment verification failed');
            }
          } catch (error) {
            alert('Payment verification failed');
          }
        },
        prefill: {
          contact: '',
          email: ''
        },
        theme: {
          color: '#2e7d32'
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    };
    document.body.appendChild(script);
  };

  if (!listing) {
    return (
      <Container>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  const totalAmount = quantity * listing.price_per_unit;
  const maxQuantity = listing.quantity;

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Payment
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h5" gutterBottom>
                {listing.crop_name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Price: ₹{listing.price_per_unit} / {listing.quantity_unit}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Available: {listing.quantity} {listing.quantity_unit}
              </Typography>

              <TextField
                fullWidth
                label="Quantity"
                type="number"
                value={quantity}
                onChange={(e) => {
                  const val = Math.min(Math.max(1, parseFloat(e.target.value) || 1), maxQuantity);
                  setQuantity(val);
                }}
                margin="normal"
                inputProps={{ min: 1, max: maxQuantity }}
              />

              <Card sx={{ mt: 2, bgcolor: 'grey.50' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography>Quantity:</Typography>
                    <Typography>{quantity} {listing.quantity_unit}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography>Price per unit:</Typography>
                    <Typography>₹{listing.price_per_unit}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="h6">Total Amount:</Typography>
                    <Typography variant="h6">₹{totalAmount.toFixed(2)}</Typography>
                  </Box>
                </CardContent>
              </Card>

              {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {error}
                </Alert>
              )}

              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handleCreateOrder}
                disabled={loading || quantity > maxQuantity}
                sx={{ mt: 3 }}
              >
                {loading ? 'Processing...' : 'Proceed to Payment'}
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default PaymentPage;

