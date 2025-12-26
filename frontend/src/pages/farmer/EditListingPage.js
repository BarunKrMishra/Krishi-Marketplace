import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  MenuItem,
  Alert,
  Grid,
  CircularProgress,
  AppBar,
  Toolbar,
  IconButton
} from '@mui/material';
import { ArrowBack, Agriculture } from '@mui/icons-material';
import { listingService } from '../../services/listingService';
import StateDistrictSelector from '../../components/StateDistrictSelector';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { t, getLanguage, onLanguageChange } from '../../i18n';

const EditListingPage = () => {
  const { listing_id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState('');
  const [lang, setLang] = useState(getLanguage());
  const [formData, setFormData] = useState({
    crop_name: '',
    crop_category: '',
    quantity: '',
    quantity_unit: 'kg',
    price_per_unit: '',
    description: '',
    location_district: '',
    location_state: '',
    delivery_method: 'both'
  });

  // Listen for language changes
  useEffect(() => {
    const unsubscribe = onLanguageChange((newLang) => {
      setLang(newLang);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    loadListing();
  }, [listing_id]);

  const loadListing = async () => {
    try {
      const response = await listingService.getListingById(listing_id);
      if (response.success) {
        const listing = response.data.listing;
        setFormData({
          crop_name: listing.crop_name || '',
          crop_category: listing.crop_category || '',
          quantity: listing.quantity || '',
          quantity_unit: listing.quantity_unit || 'kg',
          price_per_unit: listing.price_per_unit || '',
          description: listing.description || '',
          location_district: listing.location_district || '',
          location_state: listing.location_state || '',
          delivery_method: listing.delivery_method || 'both'
        });
      }
    } catch (error) {
      setError(t('common.error'));
    } finally {
      setLoadingData(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await listingService.updateListing(listing_id, formData);
      if (response.success) {
        navigate('/farmer/dashboard');
      } else {
        setError(response.message || t('common.error'));
      }
    } catch (err) {
      setError(err.response?.data?.message || t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  if (loadingData) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>{t('common.loading')}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* AppBar with Language Switcher */}
      <AppBar position="sticky" elevation={2} sx={{ bgcolor: '#2e7d32' }}>
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => navigate('/farmer/dashboard')}
            sx={{ mr: 2 }}
          >
            <ArrowBack />
          </IconButton>
          <Agriculture sx={{ mr: 1 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            {t('listing.editListing')}
          </Typography>
          <LanguageSwitcher />
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Crop Name */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label={t('listing.cropName')}
                  name="crop_name"
                  value={formData.crop_name}
                  onChange={handleChange}
                  required
                  variant="outlined"
                />
              </Grid>

              {/* Category */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label={t('listing.category')}
                  name="crop_category"
                  value={formData.crop_category}
                  onChange={handleChange}
                  select
                  variant="outlined"
                >
                  <MenuItem value="grains">{t('listing.categories.grains')}</MenuItem>
                  <MenuItem value="vegetables">{t('listing.categories.vegetables')}</MenuItem>
                  <MenuItem value="fruits">{t('listing.categories.fruits')}</MenuItem>
                  <MenuItem value="pulses">{t('listing.categories.pulses')}</MenuItem>
                  <MenuItem value="spices">{t('listing.categories.spices')}</MenuItem>
                  <MenuItem value="other">{t('listing.categories.other')}</MenuItem>
                </TextField>
              </Grid>

              {/* Quantity and Unit */}
              <Grid item xs={12} sm={6}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <TextField
                    fullWidth
                    label={t('listing.quantity')}
                    name="quantity"
                    type="number"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                    variant="outlined"
                  />
                  <TextField
                    sx={{ minWidth: 140 }}
                    label={t('listing.unit')}
                    name="quantity_unit"
                    value={formData.quantity_unit}
                    onChange={handleChange}
                    select
                    variant="outlined"
                  >
                    <MenuItem value="kg">{t('listing.units.kg')}</MenuItem>
                    <MenuItem value="quintal">{t('listing.units.quintal')}</MenuItem>
                    <MenuItem value="ton">{t('listing.units.ton')}</MenuItem>
                    <MenuItem value="piece">{t('listing.units.piece')}</MenuItem>
                    <MenuItem value="dozen">{t('listing.units.dozen')}</MenuItem>
                  </TextField>
                </Box>
              </Grid>

              {/* Price */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label={t('listing.price') + ' (₹)'}
                  name="price_per_unit"
                  type="number"
                  value={formData.price_per_unit}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  InputProps={{
                    startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>
                  }}
                />
              </Grid>

              {/* Delivery Method */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label={t('listing.deliveryMethod')}
                  name="delivery_method"
                  value={formData.delivery_method}
                  onChange={handleChange}
                  select
                  variant="outlined"
                >
                  <MenuItem value="buyer_pickup">{t('listing.deliveryMethods.buyerPickup')}</MenuItem>
                  <MenuItem value="farmer_delivery">{t('listing.deliveryMethods.farmerDelivery')}</MenuItem>
                  <MenuItem value="both">{t('listing.deliveryMethods.both')}</MenuItem>
                </TextField>
              </Grid>

              {/* Description */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label={t('listing.description')}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  multiline
                  rows={4}
                  variant="outlined"
                  placeholder={t('listing.describeProduce')}
                />
              </Grid>

              {/* Location */}
              <Grid item xs={12}>
                <StateDistrictSelector
                  state={formData.location_state}
                  district={formData.location_district}
                  onStateChange={(value) => {
                    setFormData({ ...formData, location_state: value, location_district: '' });
                  }}
                  onDistrictChange={(value) => {
                    setFormData({ ...formData, location_district: value });
                  }}
                  required={false}
                  fullWidth={true}
                />
              </Grid>

              {/* Submit Buttons */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                  <Button
                    variant="outlined"
                    onClick={() => navigate('/farmer/dashboard')}
                    fullWidth
                    disabled={loading}
                  >
                    {t('common.cancel')}
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    startIcon={loading ? <CircularProgress size={20} /> : null}
                    sx={{
                      background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)',
                      }
                    }}
                  >
                    {loading ? t('listing.updating') : t('listing.updateListing')}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default EditListingPage;
