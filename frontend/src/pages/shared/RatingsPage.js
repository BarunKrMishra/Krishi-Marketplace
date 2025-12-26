import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Rating,
  TextField,
  Button,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  IconButton,
  Alert
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import api from '../../services/api';
import { authService } from '../../services/authService';

const RatingsPage = () => {
  const { user_id } = useParams();
  const navigate = useNavigate();
  const [ratings, setRatings] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    loadRatings();
  }, [user_id]);

  const loadRatings = async () => {
    try {
      const response = await api.get(`/ratings/user/${user_id}`);
      if (response.data.success) {
        setRatings(response.data.data.ratings);
        setAverageRating(response.data.data.averageRating);
      }
    } catch (error) {
      console.error('Failed to load ratings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const response = await api.post('/ratings', {
        rated_user_id: parseInt(user_id),
        rating,
        review: review.trim() || null
      });

      if (response.data.success) {
        setSuccess('Rating submitted successfully!');
        setReview('');
        loadRatings();
      } else {
        setError(response.data.message || 'Failed to submit rating');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  const canRate = currentUser && currentUser.user_id !== parseInt(user_id);

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Ratings & Reviews
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Paper sx={{ p: 3, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Typography variant="h5">Average Rating</Typography>
            <Rating value={averageRating} readOnly precision={0.1} size="large" />
            <Typography variant="h6">({averageRating.toFixed(1)})</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            Based on {ratings.length} {ratings.length === 1 ? 'review' : 'reviews'}
          </Typography>
        </Paper>

        {canRate && (
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Write a Review
            </Typography>
            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {success}
              </Alert>
            )}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            <form onSubmit={handleSubmit}>
              <Box sx={{ mb: 2 }}>
                <Typography component="legend" gutterBottom>
                  Rating
                </Typography>
                <Rating
                  value={rating}
                  onChange={(event, newValue) => {
                    setRating(newValue || 5);
                  }}
                  size="large"
                />
              </Box>
              <TextField
                fullWidth
                label="Review (Optional)"
                multiline
                rows={4}
                value={review}
                onChange={(e) => setReview(e.target.value)}
                margin="normal"
              />
              <Button
                type="submit"
                variant="contained"
                disabled={submitting}
                sx={{ mt: 2 }}
              >
                {submitting ? 'Submitting...' : 'Submit Review'}
              </Button>
            </form>
          </Paper>
        )}

        <Typography variant="h6" gutterBottom>
          All Reviews ({ratings.length})
        </Typography>

        {ratings.length === 0 ? (
          <Paper sx={{ p: 3 }}>
            <Typography color="text.secondary">No reviews yet.</Typography>
          </Paper>
        ) : (
          ratings.map((ratingItem) => (
            <Card key={ratingItem.rating_id} sx={{ mb: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {ratingItem.rater?.name || 'Anonymous'}
                  </Typography>
                  <Rating value={ratingItem.rating} readOnly size="small" />
                </Box>
                {ratingItem.review && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {ratingItem.review}
                  </Typography>
                )}
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  {new Date(ratingItem.created_at).toLocaleDateString()}
                </Typography>
              </CardContent>
            </Card>
          ))
        )}
      </Container>
    </>
  );
};

export default RatingsPage;

