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
  TextField,
  InputAdornment,
  Chip,
  Menu,
  MenuItem,
  CircularProgress,
  Paper,
  Collapse
} from '@mui/material';
import {
  Search,
  Logout,
  Message,
  Favorite,
  ShoppingCart,
  AccountCircle,
  TrendingUp,
  Feedback,
  Receipt,
  ExpandMore,
  ExpandLess,
  LocationOn,
  AttachMoney,
  FavoriteBorder
} from '@mui/icons-material';
import { authService } from '../../services/authService';
import { listingService } from '../../services/listingService';
import { analyticsService } from '../../services/analyticsService';
import { savedListingService } from '../../services/savedListingService';
import NotificationBell from '../../components/NotificationBell';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { t, getLanguage, onLanguageChange } from '../../i18n';
import { getFirstImageUrl } from '../../utils/imageUtils';

const BuyerDashboard = () => {
  const navigate = useNavigate();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [lang, setLang] = useState(getLanguage());
  const [savedIds, setSavedIds] = useState(new Set());
  const [savingListingId, setSavingListingId] = useState(null);
  const [filters, setFilters] = useState({
    crop_name: '',
    location_state: '',
    min_price: '',
    max_price: ''
  });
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
    loadSavedListings();
  }, []);

  const loadSavedListings = async () => {
    try {
      const response = await savedListingService.getSavedListings();
      if (response.success) {
        const saved = response.data.savedListings || [];
        const ids = saved.map((item) => item.listing?.listing_id).filter(Boolean);
        setSavedIds(new Set(ids));
      }
    } catch (error) {
      console.error('Failed to load saved listings:', error);
    }
  };

  const loadListings = async (searchFilters = {}) => {
    setLoading(true);
    try {
      const response = await listingService.getListings(searchFilters);
      if (response.success) {
        setListings(response.data.listings || []);
      } else {
        setListings([]);
      }
    } catch (error) {
      console.error('Failed to load listings:', error);
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const searchFilters = {};
    if (filters.crop_name) searchFilters.crop_name = filters.crop_name;
    if (filters.location_state) searchFilters.location_state = filters.location_state;
    if (filters.min_price) searchFilters.min_price = filters.min_price;
    if (filters.max_price) searchFilters.max_price = filters.max_price;
    loadListings(searchFilters);
    
    // Track search
    analyticsService.trackSearch(filters.crop_name || '', searchFilters);
  };

  const handleQuickSearch = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      if (searchTerm.trim()) {
        setFilters({ ...filters, crop_name: searchTerm });
        loadListings({ crop_name: searchTerm });
        analyticsService.trackSearch(searchTerm, { crop_name: searchTerm });
      } else {
        loadListings();
      }
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const clearFilters = () => {
    setFilters({
      crop_name: '',
      location_state: '',
      min_price: '',
      max_price: ''
    });
    setSearchTerm('');
    loadListings();
  };

  const handleToggleSave = async (listingId) => {
    if (!listingId) return;
    setSavingListingId(listingId);
    try {
      if (savedIds.has(listingId)) {
        await savedListingService.unsaveListing(listingId);
        setSavedIds((prev) => {
          const next = new Set(prev);
          next.delete(listingId);
          return next;
        });
      } else {
        await savedListingService.saveListing(listingId);
        setSavedIds((prev) => {
          const next = new Set(prev);
          next.add(listingId);
          return next;
        });
      }
    } catch (error) {
      console.error('Failed to toggle saved listing:', error);
    } finally {
      setSavingListingId(null);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* AppBar */}
      <AppBar position="sticky" elevation={2} sx={{ bgcolor: '#2e7d32' }}>
        <Toolbar>
          <ShoppingCart sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            {t('buyer.dashboard')}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
              color="inherit"
              startIcon={<TrendingUp />}
              onClick={() => navigate('/insights')}
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              {t('buyer.insights')}
            </Button>
            <Button
              color="inherit"
              startIcon={<Receipt />}
              onClick={() => navigate('/transactions')}
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              {t('buyer.orders')}
            </Button>
            <Button
              color="inherit"
              startIcon={<Feedback />}
              onClick={() => navigate('/feedback')}
              sx={{ display: { xs: 'none', md: 'flex' } }}
            >
              {t('buyer.feedback')}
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
        <MenuItem onClick={() => { navigate('/buyer/profile'); setAnchorEl(null); }}>
          <AccountCircle sx={{ mr: 1 }} /> {t('common.profile')}
        </MenuItem>
        <MenuItem onClick={() => { navigate('/buyer/conversations'); setAnchorEl(null); }}>
          <Message sx={{ mr: 1 }} /> {t('chat.conversations')}
        </MenuItem>
        <MenuItem onClick={() => { navigate('/buyer/saved-listings'); setAnchorEl(null); }}>
          <Favorite sx={{ mr: 1 }} /> {t('buyer.savedListings')}
        </MenuItem>
        <MenuItem onClick={() => { navigate('/insights'); setAnchorEl(null); }}>
          <TrendingUp sx={{ mr: 1 }} /> {t('buyer.insights')}
        </MenuItem>
        <MenuItem onClick={() => { navigate('/transactions'); setAnchorEl(null); }}>
          <Receipt sx={{ mr: 1 }} /> {t('buyer.orders')}
        </MenuItem>
        <MenuItem onClick={() => { navigate('/feedback'); setAnchorEl(null); }}>
          <Feedback sx={{ mr: 1 }} /> {t('buyer.feedback')}
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <Logout sx={{ mr: 1 }} /> {t('common.logout')}
        </MenuItem>
      </Menu>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Welcome Section */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: '#2e7d32' }}>
            {t('buyer.welcomeBack')}, {user?.name?.split(' ')[0] || t('auth.buyer')}! 🛒
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {t('buyer.browseListings')}
          </Typography>
        </Box>

        {/* Search Bar */}
        <Paper
          elevation={2}
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 3,
            background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.05) 0%, rgba(76, 175, 80, 0.05) 100%)',
          }}
        >
          <Box sx={{ display: 'flex', gap: 2, mb: filtersOpen ? 2 : 0 }}>
            <TextField
              fullWidth
              placeholder={t('buyer.searchByCrop')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleQuickSearch}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search color="action" />
                  </InputAdornment>
                ),
                endAdornment: searchTerm && (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => {
                        setSearchTerm('');
                        loadListings();
                      }}
                    >
                      <Box sx={{ fontSize: 18 }}>×</Box>
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'white',
                  '&:hover fieldset': {
                    borderColor: '#2e7d32',
                  },
                },
              }}
            />
            <Button
              variant="contained"
              onClick={handleQuickSearch}
              sx={{
                minWidth: 120,
                background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)',
                },
              }}
            >
              {t('common.search')}
            </Button>
            <Button
              variant="outlined"
              startIcon={filtersOpen ? <ExpandLess /> : <ExpandMore />}
              onClick={() => setFiltersOpen(!filtersOpen)}
              sx={{ borderColor: '#2e7d32', color: '#2e7d32' }}
            >
              {filtersOpen ? t('buyer.hideAdvancedFilters') : t('buyer.showAdvancedFilters')}
            </Button>
          </Box>

          {/* Advanced Filters */}
          <Collapse in={filtersOpen}>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label={t('listing.cropName')}
                  value={filters.crop_name}
                  onChange={(e) => setFilters({ ...filters, crop_name: e.target.value })}
                  size="small"
                  sx={{ bgcolor: 'white' }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label={t('auth.state')}
                  value={filters.location_state}
                  onChange={(e) => setFilters({ ...filters, location_state: e.target.value })}
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOn fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ bgcolor: 'white' }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  fullWidth
                  label={t('buyer.minPrice')}
                  type="number"
                  value={filters.min_price}
                  onChange={(e) => setFilters({ ...filters, min_price: e.target.value })}
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AttachMoney fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ bgcolor: 'white' }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  fullWidth
                  label={t('buyer.maxPrice')}
                  type="number"
                  value={filters.max_price}
                  onChange={(e) => setFilters({ ...filters, max_price: e.target.value })}
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AttachMoney fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ bgcolor: 'white' }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<Search />}
                    onClick={handleSearch}
                    sx={{
                      background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
                    }}
                  >
                    Apply
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={clearFilters}
                    sx={{ minWidth: 'auto', px: 1 }}
                  >
                    Clear
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Collapse>
        </Paper>

        {/* Results Count */}
        {!loading && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="body1" color="text.secondary">
              Found <strong>{listings.length}</strong> {listings.length === 1 ? 'listing' : 'listings'}
            </Typography>
          </Box>
        )}

        {/* Listings Grid */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={60} sx={{ color: '#2e7d32' }} />
          </Box>
        ) : listings.length === 0 ? (
          <Card sx={{ textAlign: 'center', py: 8 }}>
            <CardContent>
              <ShoppingCart sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {t('buyer.noListings')}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                {t('buyer.noListingsDesc')}
              </Typography>
              <Button
                variant="outlined"
                onClick={clearFilters}
                sx={{ borderColor: '#2e7d32', color: '#2e7d32' }}
              >
                {t('common.filter')}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {listings.map((listing) => {
              const imageSrc = getFirstImageUrl(listing.image_urls);
              const isSaved = savedIds.has(listing.listing_id);
              return (
                <Grid item xs={12} sm={6} md={4} key={listing.listing_id}>
                  <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                    },
                  }}
                  onClick={() => navigate(`/buyer/listing/${listing.listing_id}`)}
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
                      <ShoppingCart sx={{ fontSize: 60, color: 'grey.400' }} />
                    </Box>
                  )}
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, flex: 1 }}>
                        {listing.crop_name}
                      </Typography>
                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                        sx={{ ml: 1 }}
                      />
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
                      Quantity: <strong>{listing.quantity} {listing.quantity_unit}</strong>
                    </Typography>
                    <Typography variant="h6" color="primary" sx={{ fontWeight: 700, mb: 1 }}>
                      ₹{listing.price_per_unit} / {listing.quantity_unit}
                    </Typography>
                    {listing.farmer && (
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        👤 {listing.farmer.name}
                      </Typography>
                    )}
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
                    <Button
                      size="small"
                      variant="contained"
                      fullWidth
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/buyer/listing/${listing.listing_id}`);
                      }}
                      sx={{
                        background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)',
                        },
                      }}
                    >
                      {t('buyer.viewDetails')}
                    </Button>
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (listing.farmer?.user_id) {
                          navigate(`/buyer/chat/${listing.farmer.user_id}`, {
                            state: { listingId: listing.listing_id }
                          });
                        }
                      }}
                    >
                      <Message />
                    </IconButton>
                    <IconButton
                      size="small"
                      color={isSaved ? 'error' : 'default'}
                      disabled={savingListingId === listing.listing_id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleSave(listing.listing_id);
                      }}
                    >
                      {isSaved ? <Favorite /> : <FavoriteBorder />}
                    </IconButton>
                  </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default BuyerDashboard;
