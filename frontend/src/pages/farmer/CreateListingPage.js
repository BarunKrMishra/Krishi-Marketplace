import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  IconButton,
  Card,
  CardMedia,
  CircularProgress,
  Chip,
  AppBar,
  Toolbar
} from '@mui/material';
import {
  CloudUpload,
  Delete,
  Image as ImageIcon,
  AddPhotoAlternate,
  ArrowBack,
  Agriculture
} from '@mui/icons-material';
import { listingService } from '../../services/listingService';
import StateDistrictSelector from '../../components/StateDistrictSelector';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { t, getLanguage, onLanguageChange } from '../../i18n';

const CreateListingPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Validate file count (max 5 images)
    if (images.length + files.length > 5) {
      setError(t('listing.maximum5Images'));
      return;
    }

    // Validate file types and sizes
    const validFiles = [];
    files.forEach(file => {
      if (!file.type.startsWith('image/')) {
        setError(`${file.name} ${t('common.error')}`);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError(`${file.name} ${t('common.error')}`);
        return;
      }
      validFiles.push(file);
    });

    if (validFiles.length === 0) return;

    // Add to images array
    setImages([...images, ...validFiles]);

    // Create previews
    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews(prev => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Create FormData for multipart/form-data
      const formDataToSend = new FormData();
      
      // Add form fields
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null && formData[key] !== undefined && formData[key] !== '') {
          formDataToSend.append(key, formData[key]);
        }
      });

      // Add images
      images.forEach((image, index) => {
        formDataToSend.append('images', image);
      });

      // Debug: Log form data
      console.log('Submitting form data:', {
        ...formData,
        imagesCount: images.length
      });

      const response = await listingService.createListing(formDataToSend);
      if (response.success) {
        navigate('/farmer/dashboard');
      } else {
        setError(response.message || t('common.error'));
      }
    } catch (err) {
      console.error('Submit error:', err);
      setError(err.response?.data?.message || t('common.error'));
    } finally {
      setLoading(false);
    }
  };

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
            {t('listing.createNewListing')}
          </Typography>
          <LanguageSwitcher />
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        {/* Free for Farmers Banner */}
        <Alert 
          severity="success" 
          sx={{ mb: 3, borderRadius: 2 }}
          icon={<Agriculture />}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
            {t('listing.freeForFarmers')}
          </Typography>
          <Typography variant="body2">
            {t('listing.easyListing')}
          </Typography>
        </Alert>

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
                  helperText={lang === 'hi' ? 'उदाहरण: गेहूं, चावल, टमाटर' : 'Example: Wheat, Rice, Tomato'}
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
                  state={formData.location_state || ''}
                  district={formData.location_district || ''}
                  onStateChange={(value) => {
                    console.log('State changed to:', value);
                    setFormData(prev => ({ ...prev, location_state: value, location_district: '' }));
                  }}
                  onDistrictChange={(value) => {
                    console.log('District changed to:', value);
                    setFormData(prev => ({ ...prev, location_district: value }));
                  }}
                  required={false}
                  fullWidth={true}
                />
              </Grid>

              {/* Image Upload Section */}
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                  {t('listing.productImages')}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {t('listing.uploadUpTo5')}
                </Typography>

                {/* Image Upload Button */}
                <Box sx={{ mb: 2 }}>
                  <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="image-upload"
                    multiple
                    type="file"
                    onChange={handleImageChange}
                    disabled={images.length >= 5}
                  />
                  <label htmlFor="image-upload">
                    <Button
                      variant="outlined"
                      component="span"
                      startIcon={<CloudUpload />}
                      disabled={images.length >= 5}
                      sx={{ mr: 2 }}
                    >
                      {images.length >= 5 ? t('listing.maximum5Images') : t('listing.addImages')}
                    </Button>
                  </label>
                  {images.length > 0 && (
                    <Chip
                      label={`${images.length} ${t('listing.imagesSelected')}`}
                      color="primary"
                      icon={<ImageIcon />}
                    />
                  )}
                </Box>

                {/* Image Previews */}
                {imagePreviews.length > 0 && (
                  <Grid container spacing={2}>
                    {imagePreviews.map((preview, index) => (
                      <Grid item xs={12} sm={6} md={4} key={index}>
                        <Card sx={{ position: 'relative' }}>
                          <CardMedia
                            component="img"
                            height="200"
                            image={preview}
                            alt={`Preview ${index + 1}`}
                            sx={{ objectFit: 'cover' }}
                          />
                          <IconButton
                            sx={{
                              position: 'absolute',
                              top: 8,
                              right: 8,
                              bgcolor: 'rgba(255, 255, 255, 0.9)',
                              '&:hover': {
                                bgcolor: 'rgba(255, 255, 255, 1)',
                              }
                            }}
                            size="small"
                            onClick={() => handleRemoveImage(index)}
                            color="error"
                          >
                            <Delete />
                          </IconButton>
                          <Box
                            sx={{
                              position: 'absolute',
                              bottom: 8,
                              left: 8,
                              bgcolor: 'rgba(0, 0, 0, 0.6)',
                              color: 'white',
                              px: 1,
                              py: 0.5,
                              borderRadius: 1,
                              fontSize: '0.75rem'
                            }}
                          >
                            {t('listing.images')} {index + 1}
                          </Box>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                )}

                {/* Empty State */}
                {imagePreviews.length === 0 && (
                  <Box
                    sx={{
                      border: '2px dashed #ccc',
                      borderRadius: 2,
                      p: 4,
                      textAlign: 'center',
                      bgcolor: 'grey.50',
                      '&:hover': {
                        bgcolor: 'grey.100',
                        borderColor: 'primary.main'
                      }
                    }}
                  >
                    <AddPhotoAlternate sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="body2" color="text.secondary">
                      {t('listing.noImagesSelected')}
                    </Typography>
                  </Box>
                )}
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
                    {loading ? t('listing.creating') : t('listing.createListing')}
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

export default CreateListingPage;
