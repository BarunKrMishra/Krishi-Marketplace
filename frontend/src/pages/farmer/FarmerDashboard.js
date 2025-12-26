import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Chip,
  Menu,
  MenuItem,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions
} from '@mui/material';
import {
  Add,
  Logout,
  Edit,
  Delete,
  Agriculture,
  AccountCircle,
  TrendingUp,
  Feedback,
  Receipt,
  CheckCircle,
  Pending,
  Cancel,
  Message
} from '@mui/icons-material';
import { authService } from '../../services/authService';
import { listingService } from '../../services/listingService';
import NotificationBell from '../../components/NotificationBell';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { t, getLanguage, onLanguageChange } from '../../i18n';
import { getFirstImageUrl } from '../../utils/imageUtils';

const FarmerDashboard = () => {
  const navigate = useNavigate();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, listingId: null });
  const [anchorEl, setAnchorEl] = useState(null);
  const [lang, setLang] = useState(getLanguage());
  const user = authService.getCurrentUser();

  // Listen for language changes
  useEffect(() => {
    const unsubscribe = onLanguageChange((newLang) => {
      setLang(newLang);
      // Don't reload listings on language change, just update the language state
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    loadListings();
  }, []);

  const loadListings = async () => {
    try {
      const response = await listingService.getMyListings();
      if (response.success) {
        setListings(response.data.listings);
      }
    } catch (error) {
      console.error('Failed to load listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleDelete = async () => {
    if (deleteDialog.listingId) {
      try {
        await listingService.deleteListing(deleteDialog.listingId);
        loadListings();
        setDeleteDialog({ open: false, listingId: null });
      } catch (error) {
        alert('Failed to delete listing');
      }
    }
  };

  const handleMarkSold = async (listingId) => {
    try {
      await listingService.markAsSold(listingId);
      loadListings();
    } catch (error) {
      alert('Failed to update listing');
    }
  };

  const getStatusChip = (status, approved) => {
    if (!approved) {
      return <Chip icon={<Pending />} label={t('farmer.pending')} color="warning" size="small" />;
    }
    switch (status) {
      case 'active':
        return <Chip icon={<CheckCircle />} label={t('farmer.active')} color="success" size="small" />;
      case 'sold':
        return <Chip icon={<Receipt />} label={t('farmer.sold')} color="info" size="small" />;
      case 'pending':
        return <Chip icon={<Pending />} label={t('farmer.pending')} color="warning" size="small" />;
      case 'rejected':
        return <Chip icon={<Cancel />} label={t('admin.reject')} color="error" size="small" />;
      default:
        return <Chip label={status} size="small" />;
    }
  };

  const stats = {
    total: listings.length,
    active: listings.filter(l => l.status === 'active' && l.admin_approved).length,
    pending: listings.filter(l => l.status === 'pending' || !l.admin_approved).length,
    sold: listings.filter(l => l.status === 'sold').length,
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* AppBar */}
      <AppBar position="sticky" elevation={2} sx={{ bgcolor: '#2e7d32' }}>
        <Toolbar>
          <Agriculture sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            {t('farmer.dashboard')}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
              color="inherit"
              startIcon={<Message />}
              onClick={() => navigate('/farmer/conversations')}
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              {t('chat.conversations')}
            </Button>
            <Button
              color="inherit"
              startIcon={<TrendingUp />}
              onClick={() => navigate('/insights')}
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              {t('farmer.insights')}
            </Button>
            <Button
              color="inherit"
              startIcon={<Receipt />}
              onClick={() => navigate('/transactions')}
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              {t('farmer.sales')}
            </Button>
            <Button
              color="inherit"
              startIcon={<Feedback />}
              onClick={() => navigate('/feedback')}
              sx={{ display: { xs: 'none', md: 'flex' } }}
            >
              {t('farmer.feedback')}
            </Button>
            <LanguageSwitcher />
            <NotificationBell />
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
            {user?.name}
          </Typography>
        </MenuItem>
        <MenuItem onClick={() => { navigate('/farmer/profile'); setAnchorEl(null); }}>
          <AccountCircle sx={{ mr: 1 }} /> {t('common.profile')}
        </MenuItem>
        <MenuItem onClick={() => { navigate('/farmer/conversations'); setAnchorEl(null); }}>
          <Message sx={{ mr: 1 }} /> {t('chat.conversations')}
        </MenuItem>
        <MenuItem onClick={() => { navigate('/insights'); setAnchorEl(null); }}>
          <TrendingUp sx={{ mr: 1 }} /> {t('farmer.insights')}
        </MenuItem>
        <MenuItem onClick={() => { navigate('/transactions'); setAnchorEl(null); }}>
          <Receipt sx={{ mr: 1 }} /> {t('farmer.sales')}
        </MenuItem>
        <MenuItem onClick={() => { navigate('/feedback'); setAnchorEl(null); }}>
          <Feedback sx={{ mr: 1 }} /> {t('farmer.feedback')}
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <Logout sx={{ mr: 1 }} /> {t('common.logout')}
        </MenuItem>
      </Menu>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Welcome Section */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: '#2e7d32' }}>
            {t('farmer.welcomeBack')}, {user?.name?.split(' ')[0] || t('auth.farmer')}! 👋
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {t('farmer.manageListings')}
          </Typography>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={6} sm={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)', color: 'white' }}>
              <CardContent>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {stats.total}
                </Typography>
                <Typography variant="body2">{t('farmer.totalListings')}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)', color: 'white' }}>
              <CardContent>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {stats.active}
                </Typography>
                <Typography variant="body2">{t('farmer.active')}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)', color: 'white' }}>
              <CardContent>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {stats.pending}
                </Typography>
                <Typography variant="body2">{t('farmer.pending')}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #2196f3 0%, #64b5f6 100%)', color: 'white' }}>
              <CardContent>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {stats.sold}
                </Typography>
                <Typography variant="body2">{t('farmer.sold')}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Action Bar */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            {t('farmer.myListings')}
          </Typography>
          <Button
            variant="contained"
            size="large"
            startIcon={<Add />}
            onClick={() => navigate('/farmer/create-listing')}
            sx={{
              background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 16px rgba(46, 125, 50, 0.4)',
              },
            }}
          >
            {t('farmer.createListing')}
          </Button>
        </Box>

        {/* Listings Grid */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={60} sx={{ color: '#2e7d32' }} />
          </Box>
        ) : listings.length === 0 ? (
          <Card sx={{ textAlign: 'center', py: 8 }}>
            <CardContent>
              <Agriculture sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {t('farmer.noListings')}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                {t('farmer.createFirstListingDesc')}
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => navigate('/farmer/create-listing')}
                sx={{
                  background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
                }}
              >
                {t('farmer.createFirstListing')}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {listings.map((listing) => {
              const imageSrc = getFirstImageUrl(listing.image_urls);
              return (
                <Grid item xs={12} sm={6} md={4} key={listing.listing_id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                    },
                  }}
                >
                  {imageSrc ? (
                    <Box
                      component="img"
                      src={imageSrc}
                      alt={listing.crop_name}
                      sx={{
                        width: '100%',
                        height: 200,
                        objectFit: 'cover',
                        borderTopLeftRadius: '16px',
                        borderTopRightRadius: '16px',
                      }}
                      onError={(e) => {
                        console.error('Image load error:', imageSrc);
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: '100%',
                        height: 200,
                        bgcolor: 'grey.100',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderTopLeftRadius: '16px',
                        borderTopRightRadius: '16px',
                      }}
                    >
                      <Agriculture sx={{ fontSize: 60, color: 'grey.400' }} />
                    </Box>
                  )}
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, flex: 1 }}>
                        {listing.crop_name}
                      </Typography>
                      {getStatusChip(listing.status, listing.admin_approved)}
                    </Box>
                    {listing.crop_category && (
                      <Chip
                        label={listing.crop_category}
                        size="small"
                        variant="outlined"
                        sx={{ mb: 1 }}
                      />
                    )}
                    <Typography variant="body2" color="text.secondary" sx={{ my: 1 }}>
                      {t('farmer.quantity')}: <strong>{listing.quantity} {listing.quantity_unit}</strong>
                    </Typography>
                    <Typography variant="h6" color="primary" sx={{ fontWeight: 700, mb: 1 }}>
                      ₹{listing.price_per_unit} / {listing.quantity_unit}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      📍 {listing.location_district}, {listing.location_state}
                    </Typography>
                    {listing.description && (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mt: 1,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {listing.description}
                      </Typography>
                    )}
                  </CardContent>
                  <CardActions sx={{ p: 2, pt: 0 }}>
                    {listing.status === 'active' && listing.admin_approved && (
                      <Button
                        size="small"
                        variant="outlined"
                        color="success"
                        onClick={() => handleMarkSold(listing.listing_id)}
                        sx={{ flex: 1 }}
                      >
                        {t('farmer.markAsSold')}
                      </Button>
                    )}
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<Edit />}
                      onClick={() => navigate(`/farmer/edit-listing/${listing.listing_id}`)}
                      sx={{ flex: 1 }}
                    >
                      {t('common.edit')}
                    </Button>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => setDeleteDialog({ open: true, listingId: listing.listing_id })}
                    >
                      <Delete />
                    </IconButton>
                  </CardActions>
                </Card>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Container>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, listingId: null })}
      >
        <DialogTitle>{t('farmer.deleteTitle')}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {t('farmer.confirmDelete')} {t('farmer.cannotUndo')}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, listingId: null })}>
            {t('common.cancel')}
          </Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            {t('common.delete')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default FarmerDashboard;
