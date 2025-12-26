import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Button,
  Chip,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  IconButton,
  ImageList,
  ImageListItem
} from '@mui/material';
import { ArrowBack, Message, Favorite, FavoriteBorder, Phone, LocationOn } from '@mui/icons-material';
import { listingService } from '../../services/listingService';
import { savedListingService } from '../../services/savedListingService';
import { authService } from '../../services/authService';
import { analyticsService } from '../../services/analyticsService';
import GoogleMap from '../../components/GoogleMap';
import { getImageUrl } from '../../utils/imageUtils';

const ListingDetailPage = () => {
  const { listing_id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const user = authService.getCurrentUser();

  useEffect(() => {
    loadListing();
    // Track listing view
    if (listing_id) {
      analyticsService.trackListingView(listing_id);
    }
  }, [listing_id]);

  useEffect(() => {
    if (user?.role !== 'buyer' || !listing_id) return;
    loadSavedStatus();
  }, [listing_id, user?.role]);

  const loadListing = async () => {
    try {
      const response = await listingService.getListingById(listing_id);
      if (response.success) {
        setListing(response.data.listing);
      }
    } catch (error) {
      console.error('Failed to load listing:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSavedStatus = async () => {
    try {
      const response = await savedListingService.getSavedListings();
      if (response.success) {
        const saved = response.data.savedListings || [];
        const matched = saved.some((item) => item.listing?.listing_id === listing_id);
        setIsSaved(matched);
      }
    } catch (error) {
      console.error('Failed to load saved status:', error);
    }
  };

  const handleContact = () => {
    if (user?.role === 'buyer' && listing?.farmer) {
      navigate(`/buyer/chat/${listing.farmer.user_id}`, {
        state: { listingId: listing.listing_id }
      });
    }
  };

  const handleToggleSave = async () => {
    if (!listing_id || user?.role !== 'buyer') return;
    setSaving(true);
    try {
      if (isSaved) {
        await savedListingService.unsaveListing(listing_id);
        setIsSaved(false);
      } else {
        await savedListingService.saveListing(listing_id);
        setIsSaved(true);
      }
    } catch (error) {
      console.error('Failed to toggle saved listing:', error);
      alert(error.response?.data?.message || 'Failed to update saved listing');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  if (!listing) {
    return (
      <Container>
        <Typography>Listing not found</Typography>
      </Container>
    );
  }

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Listing Details
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          {/* Images */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              {listing.image_urls && listing.image_urls.length > 0 ? (
                <ImageList cols={1} rowHeight={400}>
                  {listing.image_urls.map((url, index) => {
                    const imageSrc = getImageUrl(url);
                    return (
                    <ImageListItem key={index}>
                      <img
                        src={imageSrc}
                        alt={`${listing.crop_name} ${index + 1}`}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </ImageListItem>
                    );
                  })}
                </ImageList>
              ) : (
                <Box
                  sx={{
                    height: 400,
                    bgcolor: 'grey.200',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Typography color="text.secondary">No image available</Typography>
                </Box>
              )}
            </Paper>
          </Grid>

          {/* Details */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h4" gutterBottom>
                {listing.crop_name}
              </Typography>

              {listing.crop_category && (
                <Chip label={listing.crop_category} sx={{ mb: 2 }} />
              )}

              <Box sx={{ mb: 3 }}>
                <Typography variant="h5" color="primary" gutterBottom>
                  ₹{listing.price_per_unit} / {listing.quantity_unit}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Total Quantity: {listing.quantity} {listing.quantity_unit}
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ mt: 1 }}>
                  Total Value: ₹{listing.quantity * listing.price_per_unit}
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Status
                </Typography>
                <Chip
                  label={listing.status}
                  color={
                    listing.status === 'active' ? 'success' :
                    listing.status === 'sold' ? 'default' :
                    listing.status === 'pending' ? 'warning' : 'error'
                  }
                  sx={{ mb: 2 }}
                />
                {listing.admin_approved && (
                  <Chip label="Verified" color="success" sx={{ ml: 1 }} />
                )}
              </Box>

              {listing.description && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Description
                  </Typography>
                  <Typography variant="body1">{listing.description}</Typography>
                </Box>
              )}

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Location
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <LocationOn color="action" />
                  <Typography>
                    {listing.location_district}, {listing.location_state}
                  </Typography>
                </Box>
                {listing.location_pincode && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    PIN: {listing.location_pincode}
                  </Typography>
                )}
                {process.env.REACT_APP_GOOGLE_MAPS_API_KEY && (
                  <GoogleMap location={listing} height="200px" />
                )}
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Delivery Method
                </Typography>
                <Typography>
                  {listing.delivery_method === 'buyer_pickup' ? 'Buyer Pickup' :
                   listing.delivery_method === 'farmer_delivery' ? 'Farmer Delivery' :
                   'Both Options Available'}
                </Typography>
              </Box>

              {/* Farmer Details */}
              {listing.farmer && (
                <Card sx={{ mb: 3, bgcolor: 'grey.50' }}>
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>
                      Farmer Details
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      <strong>{listing.farmer.name}</strong>
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <Phone fontSize="small" color="action" />
                      <Typography variant="body2">
                        {listing.farmer.phone_number}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <LocationOn fontSize="small" color="action" />
                      <Typography variant="body2">
                        {listing.farmer.location_district}, {listing.farmer.location_state}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              )}

              {/* Actions */}
              {user?.role === 'buyer' && listing.status === 'active' && (
                <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                      variant="contained"
                      startIcon={<Message />}
                      onClick={handleContact}
                      fullWidth
                    >
                      Contact Farmer
                    </Button>
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() => navigate(`/payment/${listing.listing_id}`)}
                      fullWidth
                    >
                      Buy Now
                    </Button>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                      variant="text"
                      onClick={() => navigate(`/ratings/${listing.farmer.user_id}`)}
                      fullWidth
                    >
                      View Ratings
                    </Button>
                    <IconButton
                      color={isSaved ? 'error' : 'primary'}
                      onClick={handleToggleSave}
                      disabled={saving}
                    >
                      {isSaved ? <Favorite /> : <FavoriteBorder />}
                    </IconButton>
                  </Box>
                </Box>
              )}

              <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                Listed on: {new Date(listing.created_at).toLocaleDateString()}
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default ListingDetailPage;

