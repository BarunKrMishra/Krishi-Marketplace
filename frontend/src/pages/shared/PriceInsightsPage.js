import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Grid,
  Card,
  CardContent,
  TextField,
  MenuItem,
  AppBar,
  Toolbar,
  IconButton,
  Button
} from '@mui/material';
import { ArrowBack, TrendingUp } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const PriceInsightsPage = () => {
  const navigate = useNavigate();
  const [trends, setTrends] = useState([]);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    crop_name: '',
    location_state: ''
  });

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    setLoading(true);
    try {
      const [trendsResponse, insightsResponse] = await Promise.all([
        api.get('/insights/price-trends', { params: filters }),
        api.get('/insights/market-insights', { params: filters })
      ]);

      if (trendsResponse.data.success) {
        setTrends(trendsResponse.data.data.trends);
      }

      if (insightsResponse.data.success) {
        setInsights(insightsResponse.data.data);
      }
    } catch (error) {
      console.error('Failed to load insights:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters({ ...filters, [field]: value });
  };

  const handleApplyFilters = () => {
    loadInsights();
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Market Insights
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Price Trends & Market Insights
        </Typography>

        <Paper sx={{ p: 3, mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Crop Name"
                value={filters.crop_name}
                onChange={(e) => handleFilterChange('crop_name', e.target.value)}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="State"
                value={filters.location_state}
                onChange={(e) => handleFilterChange('location_state', e.target.value)}
                size="small"
              />
            </Grid>
            <Grid item xs={12}>
              <Button variant="contained" onClick={handleApplyFilters}>
                Apply Filters
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {loading ? (
          <Typography>Loading insights...</Typography>
        ) : (
          <Grid container spacing={3}>
            {insights?.popularCrops && (
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Popular Crops
                    </Typography>
                    {insights.popularCrops.slice(0, 5).map((crop, index) => (
                      <Box key={index} sx={{ mb: 2 }}>
                        <Typography variant="body1" fontWeight="bold">
                          {crop.crop_name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {crop.count} listings | Avg: ₹{parseFloat(crop.avg_price).toFixed(2)}
                        </Typography>
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              </Grid>
            )}

            {insights?.priceRanges && (
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Price Ranges
                    </Typography>
                    {insights.priceRanges.slice(0, 5).map((range, index) => (
                      <Box key={index} sx={{ mb: 2 }}>
                        <Typography variant="body1" fontWeight="bold">
                          {range.crop_name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          ₹{parseFloat(range.min_price).toFixed(2)} - ₹{parseFloat(range.max_price).toFixed(2)}
                          {' '}(Avg: ₹{parseFloat(range.avg_price).toFixed(2)})
                        </Typography>
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              </Grid>
            )}

            {trends.length > 0 && (
              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      <TrendingUp sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Price Trends (Last 30 Days)
                    </Typography>
                    <Box sx={{ overflowX: 'auto' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                          <tr>
                            <th style={{ padding: '8px', textAlign: 'left' }}>Date</th>
                            <th style={{ padding: '8px', textAlign: 'right' }}>Avg Price</th>
                            <th style={{ padding: '8px', textAlign: 'right' }}>Min Price</th>
                            <th style={{ padding: '8px', textAlign: 'right' }}>Max Price</th>
                            <th style={{ padding: '8px', textAlign: 'right' }}>Listings</th>
                          </tr>
                        </thead>
                        <tbody>
                          {trends.map((trend, index) => (
                            <tr key={index}>
                              <td style={{ padding: '8px' }}>{trend.date}</td>
                              <td style={{ padding: '8px', textAlign: 'right' }}>
                                ₹{parseFloat(trend.avg_price).toFixed(2)}
                              </td>
                              <td style={{ padding: '8px', textAlign: 'right' }}>
                                ₹{parseFloat(trend.min_price).toFixed(2)}
                              </td>
                              <td style={{ padding: '8px', textAlign: 'right' }}>
                                ₹{parseFloat(trend.max_price).toFixed(2)}
                              </td>
                              <td style={{ padding: '8px', textAlign: 'right' }}>{trend.count}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            )}
          </Grid>
        )}
      </Container>
    </>
  );
};

export default PriceInsightsPage;

