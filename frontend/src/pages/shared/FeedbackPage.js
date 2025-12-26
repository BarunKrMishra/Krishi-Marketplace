import React, { useState } from 'react';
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
  Rating,
  AppBar,
  Toolbar,
  IconButton
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import api from '../../services/api';
import { authService } from '../../services/authService';

const FeedbackPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    feedback_type: 'general',
    title: '',
    description: '',
    rating: 0
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.title || !formData.description) {
      setError('Title and description are required');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/feedback', formData);
      if (response.data.success) {
        setSuccess('Feedback submitted successfully! Thank you for your input.');
        setFormData({
          feedback_type: 'general',
          title: '',
          description: '',
          rating: 0
        });
        setTimeout(() => {
          navigate(-1);
        }, 2000);
      } else {
        setError(response.data.message || 'Failed to submit feedback');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Submit Feedback
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom>
            We Value Your Feedback
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Help us improve by sharing your thoughts, reporting bugs, or suggesting features.
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Feedback Type"
              name="feedback_type"
              value={formData.feedback_type}
              onChange={handleChange}
              margin="normal"
              select
              required
            >
              <MenuItem value="bug">Bug Report</MenuItem>
              <MenuItem value="feature_request">Feature Request</MenuItem>
              <MenuItem value="improvement">Improvement Suggestion</MenuItem>
              <MenuItem value="complaint">Complaint</MenuItem>
              <MenuItem value="compliment">Compliment</MenuItem>
              <MenuItem value="general">General Feedback</MenuItem>
            </TextField>

            <TextField
              fullWidth
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              margin="normal"
              required
              placeholder="Brief summary of your feedback"
            />

            <TextField
              fullWidth
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              margin="normal"
              required
              multiline
              rows={6}
              placeholder="Please provide detailed information..."
            />

            <Box sx={{ mt: 2, mb: 2 }}>
              <Typography component="legend" gutterBottom>
                Rating (Optional)
              </Typography>
              <Rating
                name="rating"
                value={parseInt(formData.rating)}
                onChange={(event, newValue) => {
                  setFormData({ ...formData, rating: newValue || 0 });
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
              <Button
                variant="outlined"
                onClick={() => navigate(-1)}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Feedback'}
              </Button>
            </Box>
          </form>
        </Paper>
      </Container>
    </>
  );
};

export default FeedbackPage;

