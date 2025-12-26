import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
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
  CircularProgress,
  Button
} from '@mui/material';
import { 
  Logout, 
  TrendingUp, 
  Visibility, 
  Message, 
  Search, 
  PersonAdd,
  Inventory,
  Receipt,
  ArrowBack,
  Analytics as AnalyticsIcon
} from '@mui/icons-material';
import { authService } from '../../services/authService';
import api from '../../services/api';

const AnalyticsDashboard = () => {
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/analytics/dashboard');
      if (response.data.success) {
        setAnalytics(response.data.data);
      } else {
        setError(response.data.message || 'Failed to load analytics');
      }
    } catch (error) {
      console.error('Failed to load analytics:', error);
      setError(error.response?.data?.message || 'Failed to load analytics. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Box sx={{ textAlign: 'center' }}>
          <CircularProgress size={60} sx={{ color: '#2e7d32', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            Loading analytics...
          </Typography>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <AppBar position="sticky" elevation={2} sx={{ bgcolor: '#2e7d32' }}>
          <Toolbar>
            <AnalyticsIcon sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
              Analytics Dashboard
            </Typography>
            <Button color="inherit" startIcon={<ArrowBack />} onClick={() => navigate('/admin/dashboard')}>
              Back
            </Button>
            <IconButton color="inherit" onClick={handleLogout}>
              <Logout />
            </IconButton>
          </Toolbar>
        </AppBar>
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" color="error" gutterBottom>
              {error}
            </Typography>
            <Button variant="contained" onClick={loadAnalytics} sx={{ mt: 2 }}>
              Retry
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  if (!analytics || !analytics.overview) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <AppBar position="sticky" elevation={2} sx={{ bgcolor: '#2e7d32' }}>
          <Toolbar>
            <AnalyticsIcon sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
              Analytics Dashboard
            </Typography>
            <Button color="inherit" startIcon={<ArrowBack />} onClick={() => navigate('/admin/dashboard')}>
              Back
            </Button>
            <IconButton color="inherit" onClick={handleLogout}>
              <Logout />
            </IconButton>
          </Toolbar>
        </AppBar>
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              No analytics data available
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Analytics data will appear here as users interact with the platform.
            </Typography>
          </Paper>
        </Container>
      </Box>
    );
  }

  const { overview, dailyActiveUsers } = analytics;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="sticky" elevation={2} sx={{ bgcolor: '#2e7d32' }}>
        <Toolbar>
          <AnalyticsIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Analytics Dashboard
          </Typography>
          <Button color="inherit" startIcon={<ArrowBack />} onClick={() => navigate('/admin/dashboard')}>
            Back
          </Button>
          <IconButton color="inherit" onClick={handleLogout}>
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, color: '#2e7d32', mb: 4 }}>
          Platform Analytics
        </Typography>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #2196f3 0%, #64b5f6 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <TrendingUp sx={{ mr: 1, fontSize: 32 }} />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Total Events</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {overview.totalEvents || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Visibility sx={{ mr: 1, fontSize: 32 }} />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Page Views</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {overview.pageViews || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Message sx={{ mr: 1, fontSize: 32 }} />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Messages Sent</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {overview.messagesSent || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Search sx={{ mr: 1, fontSize: 32 }} />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Searches</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {overview.searchesPerformed || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <PersonAdd sx={{ mr: 1, fontSize: 32 }} />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>New Users</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {overview.usersRegistered || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #f44336 0%, #e57373 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Visibility sx={{ mr: 1, fontSize: 32 }} />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Listing Views</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {overview.listingViews || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #00bcd4 0%, #4dd0e1 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Inventory sx={{ mr: 1, fontSize: 32 }} />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Listings Created</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {overview.listingsCreated || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #ff6f00 0%, #ffb74d 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Receipt sx={{ mr: 1, fontSize: 32 }} />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>Transactions</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {overview.transactionsCompleted || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {dailyActiveUsers && dailyActiveUsers.length > 0 && (
          <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
              Daily Active Users (Last 30 Days)
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: 'grey.50' }}>
                    <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>Active Users</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {dailyActiveUsers.map((day, index) => (
                    <TableRow
                      key={index}
                      sx={{
                        '&:hover': { bgcolor: 'action.hover' },
                        transition: 'background-color 0.2s',
                      }}
                    >
                      <TableCell>{day.date || 'N/A'}</TableCell>
                      <TableCell align="right">
                        <Typography variant="body1" sx={{ fontWeight: 600, color: 'primary.main' }}>
                          {day.count || 0}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}
      </Container>
    </Box>
  );
};

export default AnalyticsDashboard;
