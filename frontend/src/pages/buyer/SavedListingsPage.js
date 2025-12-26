import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Grid,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
  Chip,
  CircularProgress,
  Paper
} from '@mui/material';
import {
  ArrowBack,
  Favorite,
  Message,
  LocationOn,
  AttachMoney,
  Delete
} from '@mui/icons-material';
import { savedListingService } from '../../services/savedListingService';
import { authService } from '../../services/authService';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { t, getLanguage, onLanguageChange } from '../../i18n';
import { getFirstImageUrl } from '../../utils/imageUtils';

const SavedListingsPage = () => {
  const navigate = useNavigate();
  const [savedListings, setSavedListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState(null);
  const [lang, setLang] = useState(getLanguage());
  const user = authService.getCurrentUser();

  useEffect(() => {
    const unsubscribe = onLanguageChange((newLang) => {
      setLang(newLang);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    loadSavedListings();
  }, []);

  const loadSavedListings = async () => {
    try {
      const response = await savedListingService.getSavedListings();
      if (response.success) {
        setSavedListings(response.data.savedListings || []);
      }
    } catch (error) {
      console.error('Failed to load saved listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (listingId) => {
    setRemoving(listingId);
    try {
      await savedListingService.unsaveListing(listingId);
      loadSavedListings();
    } catch (error) {
      alert('Failed to remove from saved');
    } finally {
      setRemoving(null);
    }
  };

  const handleContact = (farmerId, listingId) => {
    navigate(`/buyer/chat/${farmerId}`, {
      state: { listingId }
    });
  };

  const handleViewDetails = (listingId) => {
    navigate(`/buyer/listing/${listingId}`);
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {t('buyer.mySavedListings')}
          </Typography>
          <LanguageSwitcher />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : savedListings.length === 0 ? (
          <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
            <Favorite sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              {t('buyer.noSavedListings')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('buyer.noSavedListingsDesc')}
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {savedListings.map((saved) => {
              const listing = saved.listing;
              if (!listing) return null;

              const imageUrl = getFirstImageUrl(listing.image_urls);

              return (
                <Grid item xs={12} sm={6} md={4} key={saved.saved_id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 4
                      }
                    }}
                  >
                    {imageUrl && (
                      <CardMedia
                        component="img"
                        height="200"
                        image={imageUrl}
                        alt={listing.crop_name}
                        sx={{ objectFit: 'cover' }}
                      />
                    )}
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                        <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
                          {listing.crop_name}
                        </Typography>
                        <Chip
                          label={listing.status}
                          size="small"
                          color={
                            listing.status === 'active' ? 'success' :
                            listing.status === 'pending' ? 'warning' :
                            'default'
                          }
                        />
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <AttachMoney sx={{ fontSize: 18, color: 'primary.main' }} />
                        <Typography variant="body1" sx={{ fontWeight: 600, color: 'primary.main' }}>
                          ₹{listing.price_per_unit} / {listing.quantity_unit}
                        </Typography>
                      </Box>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {t('listing.quantity')}: {listing.quantity} {listing.quantity_unit}
                      </Typography>

                      {listing.location_district && listing.location_state && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                          <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            {listing.location_district}, {listing.location_state}
                          </Typography>
                        </Box>
                      )}

                      {listing.farmer && (
                        <Typography variant="body2" color="text.secondary">
                          {t('buyer.farmer')}: {listing.farmer.name}
                        </Typography>
                      )}
                    </CardContent>
                    <CardActions sx={{ p: 2, pt: 0 }}>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => handleViewDetails(listing.listing_id)}
                        sx={{ flex: 1 }}
                      >
                        {t('buyer.viewDetails')}
                      </Button>
                      {listing.farmer && (
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleContact(listing.farmer.user_id, listing.listing_id)}
                        >
                          <Message />
                        </IconButton>
                      )}
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleUnsave(listing.listing_id)}
                        disabled={removing === listing.listing_id}
                      >
                        {removing === listing.listing_id ? (
                          <CircularProgress size={20} />
                        ) : (
                          <Delete />
                        )}
                      </IconButton>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Container>
    </>
  );
};

export default SavedListingsPage;

