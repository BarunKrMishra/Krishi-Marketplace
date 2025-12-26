import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Tabs,
  Tab,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Menu,
  MenuItem
} from '@mui/material';
import {
  Logout,
  CheckCircle,
  Cancel,
  AdminPanelSettings,
  People,
  Inventory,
  ReportProblem,
  AccountCircle,
  Analytics
} from '@mui/icons-material';
import { authService } from '../../services/authService';
import api from '../../services/api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [listings, setListings] = useState([]);
  const [reports, setReports] = useState([]);
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null); // legacy global
  const [actionLoadingId, setActionLoadingId] = useState(null); // per-item spinner
  const [anchorEl, setAnchorEl] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState({ open: false, type: '', id: null });

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const statsResponse = await api.get('/admin/dashboard');
      if (statsResponse.data.success) {
        setStats(statsResponse.data.data);
      }

      if (tab === 0) {
        const listingsResponse = await api.get('/admin/listings?status=pending');
        if (listingsResponse.data.success) {
          setListings(listingsResponse.data.data.listings);
        }
      } else {
        const reportsResponse = await api.get('/admin/reports?status=pending');
        if (reportsResponse.data.success) {
          setReports(reportsResponse.data.data.reports);
        }
      }
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleApprove = async () => {
    if (!confirmDialog.id) return;
    const listingId = confirmDialog.id;
    setActionLoading('approve');
    setActionLoadingId(`approve-${listingId}`);
    try {
      const response = await api.patch(`/admin/listings/${listingId}/approve`);
      if (response.data.success) {
        setConfirmDialog({ open: false, type: '', id: null });
        // Optimistic update: remove listing from local list
        setListings((prev) => prev.filter((l) => l.listing_id !== listingId));
        loadDashboard();
      } else {
        alert(`Failed to approve: ${response.data.message || 'Unknown error'}`);
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to approve listing';
      alert(`Error: ${errorMessage}`);
    } finally {
      setActionLoading(null);
      setActionLoadingId(null);
    }
  };

  const handleReject = async () => {
    if (!confirmDialog.id) return;
    const listingId = confirmDialog.id;
    setActionLoading('reject');
    setActionLoadingId(`reject-${listingId}`);
    try {
      const response = await api.patch(`/admin/listings/${listingId}/reject`);
      if (response.data.success) {
        setConfirmDialog({ open: false, type: '', id: null });
        setListings((prev) => prev.filter((l) => l.listing_id !== listingId));
        loadDashboard();
      } else {
        alert(`Failed to reject: ${response.data.message || 'Unknown error'}`);
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to reject listing';
      alert(`Error: ${errorMessage}`);
    } finally {
      setActionLoading(null);
      setActionLoadingId(null);
    }
  };

  const handleReportStatus = async (reportId, status) => {
    setActionLoading(`report-${reportId}`);
    try {
      await api.patch(`/admin/reports/${reportId}/status`, { status });
      loadDashboard();
    } catch (error) {
      alert('Failed to update report status');
    } finally {
      setActionLoading(null);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      active: 'success',
      sold: 'default',
      rejected: 'error',
      expired: 'default',
      reviewed: 'info',
      resolved: 'success',
      dismissed: 'default'
    };
    return colors[status] || 'default';
  };

  const user = authService.getCurrentUser();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* AppBar */}
      <AppBar position="sticky" elevation={2} sx={{ bgcolor: '#2e7d32' }}>
        <Toolbar>
          <AdminPanelSettings sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Admin Dashboard
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
              color="inherit"
              startIcon={<Analytics />}
              onClick={() => navigate('/admin/analytics')}
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              Analytics
            </Button>
            <IconButton
              color="inherit"
              onClick={(e) => setAnchorEl(e.currentTarget)}
            >
              <AccountCircle />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* User Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem disabled>
          <Typography variant="body2" color="text.secondary">
            {user?.name || 'Admin'}
          </Typography>
        </MenuItem>
        <MenuItem onClick={() => { navigate('/admin/analytics'); setAnchorEl(null); }}>
          <Analytics sx={{ mr: 1 }} /> Analytics
        </MenuItem>
        <MenuItem onClick={() => { navigate('/admin/users'); setAnchorEl(null); }}>
          <People sx={{ mr: 1 }} /> User Management
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <Logout sx={{ mr: 1 }} /> Logout
        </MenuItem>
      </Menu>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Welcome Section */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: '#2e7d32' }}>
            Admin Control Panel 🛡️
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage listings, users, and reports
          </Typography>
        </Box>

        {/* Stats Cards */}
        {stats && (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={6} sm={6} md={3}>
              <Card sx={{ background: 'linear-gradient(135deg, #2196f3 0%, #64b5f6 100%)', color: 'white' }}>
                <CardContent>
                  <People sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {stats.users.total}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Total Users
                  </Typography>
                  <Typography variant="caption" sx={{ display: 'block', mt: 1, opacity: 0.8 }}>
                    {stats.users.farmers} Farmers • {stats.users.buyers} Buyers
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} sm={6} md={3}>
              <Card sx={{ background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)', color: 'white' }}>
                <CardContent>
                  <Inventory sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {stats.listings.total}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Total Listings
                  </Typography>
                  <Typography variant="caption" sx={{ display: 'block', mt: 1, opacity: 0.8 }}>
                    {stats.listings.active} Active
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} sm={6} md={3}>
              <Card sx={{ background: 'linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)', color: 'white' }}>
                <CardContent>
                  <CheckCircle sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {stats.listings.pending}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Pending Approvals
                  </Typography>
                  <Typography variant="caption" sx={{ display: 'block', mt: 1, opacity: 0.8 }}>
                    Awaiting review
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6} sm={6} md={3}>
              <Card sx={{ background: 'linear-gradient(135deg, #f44336 0%, #e57373 100%)', color: 'white' }}>
                <CardContent>
                  <ReportProblem sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {stats.reports.pending}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Pending Reports
                  </Typography>
                  <Typography variant="caption" sx={{ display: 'block', mt: 1, opacity: 0.8 }}>
                    Need attention
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* Tabs */}
        <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
          <Tabs
            value={tab}
            onChange={(e, newValue) => setTab(newValue)}
            sx={{
              borderBottom: 1,
              borderColor: 'divider',
              bgcolor: 'background.paper',
              '& .MuiTab-root': {
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '1rem',
              },
            }}
          >
            <Tab label="Pending Listings" icon={<Inventory />} iconPosition="start" />
            <Tab label="Reports" icon={<ReportProblem />} iconPosition="start" />
          </Tabs>

          {/* Pending Listings Tab */}
          {tab === 0 && (
            <TableContainer>
              {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                  <CircularProgress size={60} sx={{ color: '#2e7d32' }} />
                </Box>
              ) : listings.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <CheckCircle sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No pending listings
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    All listings have been reviewed
                  </Typography>
                </Box>
              ) : (
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'grey.50' }}>
                      <TableCell sx={{ fontWeight: 600 }}>Crop</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Farmer</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Quantity</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Price</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="center">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {listings.map((listing) => (
                      <TableRow
                        key={listing.listing_id}
                        sx={{
                          '&:hover': { bgcolor: 'action.hover' },
                          transition: 'background-color 0.2s',
                        }}
                      >
                        <TableCell>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            {listing.crop_name}
                          </Typography>
                          {listing.crop_category && (
                            <Chip
                              label={listing.crop_category}
                              size="small"
                              variant="outlined"
                              sx={{ mt: 0.5 }}
                            />
                          )}
                        </TableCell>
                        <TableCell>{listing.farmer?.name || 'N/A'}</TableCell>
                        <TableCell>
                          {listing.quantity} {listing.quantity_unit}
                        </TableCell>
                        <TableCell>
                          <Typography variant="body1" sx={{ fontWeight: 600, color: 'primary.main' }}>
                            ₹{listing.price_per_unit}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {listing.location_district}, {listing.location_state}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={listing.status}
                            color={getStatusColor(listing.status)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                            <Button
                              size="small"
                              variant="contained"
                              color="success"
                              startIcon={actionLoadingId === `approve-${listing.listing_id}` ? <CircularProgress size={16} color="inherit" /> : <CheckCircle />}
                              onClick={() => setConfirmDialog({ open: true, type: 'approve', id: listing.listing_id })}
                              disabled={!!actionLoadingId}
                              sx={{
                                background: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)',
                                '&:hover': {
                                  background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
                                },
                              }}
                            >
                              Approve
                            </Button>
                            <Button
                              size="small"
                              variant="contained"
                              color="error"
                              startIcon={actionLoadingId === `reject-${listing.listing_id}` ? <CircularProgress size={16} color="inherit" /> : <Cancel />}
                              onClick={() => setConfirmDialog({ open: true, type: 'reject', id: listing.listing_id })}
                              disabled={!!actionLoadingId}
                            >
                              Reject
                            </Button>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </TableContainer>
          )}

          {/* Reports Tab */}
          {tab === 1 && (
            <TableContainer>
              {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                  <CircularProgress size={60} sx={{ color: '#2e7d32' }} />
                </Box>
              ) : reports.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <ReportProblem sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No pending reports
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    All reports have been reviewed
                  </Typography>
                </Box>
              ) : (
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'grey.50' }}>
                      <TableCell sx={{ fontWeight: 600 }}>Reason</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Listing</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Reporter</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="center">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {reports.map((report) => (
                      <TableRow
                        key={report.report_id}
                        sx={{
                          '&:hover': { bgcolor: 'action.hover' },
                          transition: 'background-color 0.2s',
                        }}
                      >
                        <TableCell>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            {report.reason}
                          </Typography>
                          {report.description && (
                            <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.5 }}>
                              {report.description}
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          {report.listing?.crop_name || 'N/A'}
                        </TableCell>
                        <TableCell>{report.reporter?.name || 'N/A'}</TableCell>
                        <TableCell>
                          <Chip
                            label={report.status}
                            color={getStatusColor(report.status)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                            <Button
                              size="small"
                              variant="outlined"
                              color="success"
                              onClick={() => handleReportStatus(report.report_id, 'resolved')}
                              disabled={actionLoading === `report-${report.report_id}`}
                            >
                              Resolve
                            </Button>
                            <Button
                              size="small"
                              variant="outlined"
                              color="error"
                              onClick={() => handleReportStatus(report.report_id, 'dismissed')}
                              disabled={actionLoading === `report-${report.report_id}`}
                            >
                              Dismiss
                            </Button>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </TableContainer>
          )}
        </Paper>
      </Container>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmDialog.open}
        onClose={() => setConfirmDialog({ open: false, type: '', id: null })}
      >
        <DialogTitle>
          {confirmDialog.type === 'approve' ? 'Approve Listing?' : 'Reject Listing?'}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {confirmDialog.type === 'approve'
              ? 'Are you sure you want to approve this listing? It will become visible to buyers.'
              : 'Are you sure you want to reject this listing? This action cannot be undone.'}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog({ open: false, type: '', id: null })}>
            Cancel
          </Button>
          <Button
            onClick={confirmDialog.type === 'approve' ? handleApprove : handleReject}
            color={confirmDialog.type === 'approve' ? 'success' : 'error'}
            variant="contained"
            disabled={!!actionLoadingId}
          >
            {actionLoadingId ? <CircularProgress size={20} /> : confirmDialog.type === 'approve' ? 'Approve' : 'Reject'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminDashboard;
