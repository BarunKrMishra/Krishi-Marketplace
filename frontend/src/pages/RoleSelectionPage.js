import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Alert,
  Card,
  CardContent,
  Fade,
  CircularProgress,
  Grid
} from '@mui/material';
import {
  Agriculture,
  ShoppingCart,
  Person,
  ArrowBack
} from '@mui/icons-material';
import { authService } from '../services/authService';
import StateDistrictSelector from '../components/StateDistrictSelector';
import { getStateByCode } from '../utils/indianStatesDistricts';

const RoleSelectionPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { phoneNumber, otp } = location.state || {};
  const [role, setRole] = useState('farmer');
  const [name, setName] = useState('');
  const [locationState, setLocationState] = useState('');
  const [locationDistrict, setLocationDistrict] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Name is required');
      return;
    }

    setLoading(true);

    try {
      // Convert state code to state name if needed
      const stateName = locationState ? (getStateByCode(locationState)?.name || locationState) : '';
      
      const response = await authService.verifyOTP(phoneNumber, otp, {
        name,
        role,
        location_state: stateName,
        location_district: locationDistrict
      });

      if (response.success) {
        navigate(`/${role}/dashboard`);
      } else {
        setError(response.message || 'Registration failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  if (!phoneNumber || !otp) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 50%, #66bb6a 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: 4,
        }}
      >
        <Container maxWidth="sm">
          <Paper elevation={24} sx={{ p: 4, borderRadius: 4 }}>
            <Alert severity="error" sx={{ mb: 2 }}>
              Invalid access. Please login first.
            </Alert>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate('/login')}
              sx={{
                background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
              }}
            >
              Go to Login
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 50%, #66bb6a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.1,
        },
      }}
    >
      <Container maxWidth="md">
        <Fade in={true} timeout={800}>
          <Paper
            elevation={24}
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: 4,
              background: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(10px)',
            }}
          >
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  fontWeight: 700,
                  color: '#2e7d32',
                  mb: 1,
                  background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Complete Your Profile
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Tell us about yourself to get started
              </Typography>
            </Box>

            {/* Error Alert */}
            {error && (
              <Fade in={!!error}>
                <Alert
                  severity="error"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                  }}
                  onClose={() => setError('')}
                >
                  {error}
                </Alert>
              </Fade>
            )}

            <form onSubmit={handleSubmit}>
              {/* Role Selection */}
              <FormControl component="fieldset" sx={{ mb: 4, width: '100%' }}>
                <FormLabel
                  component="legend"
                  sx={{
                    mb: 2,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'text.primary',
                  }}
                >
                  I am a
                </FormLabel>
                <RadioGroup
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  sx={{ flexDirection: 'row', gap: 2 }}
                >
                  <Card
                    sx={{
                      flex: 1,
                      cursor: 'pointer',
                      border: role === 'farmer' ? '2px solid #2e7d32' : '2px solid transparent',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: '#2e7d32',
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 16px rgba(46, 125, 50, 0.2)',
                      },
                    }}
                    onClick={() => setRole('farmer')}
                  >
                    <CardContent sx={{ textAlign: 'center', py: 3 }}>
                      <Agriculture
                        sx={{
                          fontSize: 48,
                          color: role === 'farmer' ? '#2e7d32' : 'text.secondary',
                          mb: 1,
                        }}
                      />
                      <FormControlLabel
                        value="farmer"
                        control={<Radio />}
                        label="Farmer"
                        sx={{ m: 0 }}
                      />
                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                        Sell your produce
                      </Typography>
                    </CardContent>
                  </Card>
                  <Card
                    sx={{
                      flex: 1,
                      cursor: 'pointer',
                      border: role === 'buyer' ? '2px solid #2e7d32' : '2px solid transparent',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: '#2e7d32',
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 16px rgba(46, 125, 50, 0.2)',
                      },
                    }}
                    onClick={() => setRole('buyer')}
                  >
                    <CardContent sx={{ textAlign: 'center', py: 3 }}>
                      <ShoppingCart
                        sx={{
                          fontSize: 48,
                          color: role === 'buyer' ? '#2e7d32' : 'text.secondary',
                          mb: 1,
                        }}
                      />
                      <FormControlLabel
                        value="buyer"
                        control={<Radio />}
                        label="Buyer"
                        sx={{ m: 0 }}
                      />
                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                        Buy fresh produce
                      </Typography>
                    </CardContent>
                  </Card>
                </RadioGroup>
              </FormControl>

              {/* Form Fields */}
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError('');
                    }}
                    required
                    InputProps={{
                      startAdornment: (
                        <Person sx={{ mr: 1, color: 'action.active' }} />
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '&:hover fieldset': {
                          borderColor: '#2e7d32',
                        },
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <StateDistrictSelector
                    state={locationState}
                    district={locationDistrict}
                    onStateChange={(value) => {
                      setLocationState(value);
                      setLocationDistrict(''); // Reset district when state changes
                    }}
                    onDistrictChange={setLocationDistrict}
                    required={false}
                    fullWidth={true}
                  />
                </Grid>
              </Grid>

              {/* Submit Button */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading || !name.trim()}
                sx={{
                  mt: 4,
                  mb: 2,
                  py: 1.5,
                  background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
                  fontSize: '1rem',
                  fontWeight: 600,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 16px rgba(46, 125, 50, 0.4)',
                  },
                  '&:disabled': {
                    background: '#e0e0e0',
                  },
                }}
              >
                {loading ? (
                  <CircularProgress size={24} sx={{ color: 'white' }} />
                ) : (
                  'Complete Registration'
                )}
              </Button>

              {/* Back Button */}
              <Box sx={{ textAlign: 'center' }}>
                <Button
                  startIcon={<ArrowBack />}
                  onClick={() => navigate('/login')}
                  sx={{ color: 'text.secondary' }}
                >
                  Back to Login
                </Button>
              </Box>
            </form>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
};

export default RoleSelectionPage;

