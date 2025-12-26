import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  useTheme,
  useMediaQuery,
  Chip,
  Paper
} from '@mui/material';
import {
  Agriculture,
  ShoppingCart,
  TrendingUp,
  PhoneAndroid,
  LocalShipping,
  VerifiedUser,
  Support,
  ArrowForward,
  CheckCircle,
  People,
  Inventory,
  AttachMoney,
  Speed,
  Chat,
  Storefront,
  TrendingDown,
  Shield
} from '@mui/icons-material';

const HomePage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const heroBadges = [
    { label: 'Zero listing fees for farmers', icon: <CheckCircle /> },
    { label: 'Verified buyers and sellers', icon: <VerifiedUser /> },
    { label: 'Hindi + English support', icon: <PhoneAndroid /> }
  ];

  const stats = [
    { number: '10k+', label: 'Active Farmers', icon: <People /> },
    { number: '50k+', label: 'Listings', icon: <Inventory /> },
    { number: 'Rs 15 Cr+', label: 'Transactions', icon: <AttachMoney /> },
    { number: '99%', label: 'Satisfaction', icon: <CheckCircle /> }
  ];

  const marketPulse = [
    { crop: 'Wheat', price: 'Rs 22/kg', trend: '+4%', up: true },
    { crop: 'Tomato', price: 'Rs 18/kg', trend: '-3%', up: false },
    { crop: 'Onion', price: 'Rs 26/kg', trend: '+1%', up: true }
  ];

  const features = [
    {
      icon: <Storefront sx={{ fontSize: 40 }} />,
      title: 'Direct trade, fair prices',
      description: 'No middlemen. Farmers set prices and buyers get fresh produce straight from the source.',
      accent: '#2f7d38',
      tone: 'rgba(47, 125, 56, 0.12)'
    },
    {
      icon: <TrendingUp sx={{ fontSize: 40 }} />,
      title: 'Smart price signals',
      description: 'Live market trends and insights help you time your sale or negotiate better.',
      accent: '#c4653a',
      tone: 'rgba(196, 101, 58, 0.12)'
    },
    {
      icon: <Chat sx={{ fontSize: 40 }} />,
      title: 'Instant chat',
      description: 'Start a conversation in seconds. Negotiate quantity, delivery, and price in one place.',
      accent: '#1b5e20',
      tone: 'rgba(27, 94, 32, 0.12)'
    },
    {
      icon: <Shield sx={{ fontSize: 40 }} />,
      title: 'Secure transactions',
      description: 'Verified profiles, safe payments, and transparent listing approvals.',
      accent: '#2a6f9a',
      tone: 'rgba(42, 111, 154, 0.12)'
    },
    {
      icon: <LocalShipping sx={{ fontSize: 40 }} />,
      title: 'Flexible delivery',
      description: 'Choose buyer pickup, farmer delivery, or both based on your convenience.',
      accent: '#7b4b2a',
      tone: 'rgba(123, 75, 42, 0.12)'
    },
    {
      icon: <PhoneAndroid sx={{ fontSize: 40 }} />,
      title: 'Made for mobile',
      description: 'Clean, quick interface designed for use in fields, markets, and on the go.',
      accent: '#f4b63d',
      tone: 'rgba(244, 182, 61, 0.15)'
    }
  ];

  const flows = [
    {
      title: 'For Farmers',
      icon: <Agriculture sx={{ fontSize: 36 }} />,
      steps: [
        'Create a listing in 2 minutes',
        'Get buyer inquiries on chat',
        'Close deals with secure payments'
      ],
      cta: 'Start selling',
      color: '#2f7d38'
    },
    {
      title: 'For Buyers',
      icon: <ShoppingCart sx={{ fontSize: 36 }} />,
      steps: [
        'Filter crops by price and location',
        'Chat with verified farmers',
        'Pick up or request delivery'
      ],
      cta: 'Start buying',
      color: '#c4653a'
    }
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'var(--color-sand)' }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'rgba(247, 242, 234, 0.9)',
          color: 'var(--color-ink)',
          borderBottom: '1px solid rgba(123, 75, 42, 0.12)',
          backdropFilter: 'blur(10px)'
        }}
      >
        <Toolbar>
          <Agriculture sx={{ mr: 1.5, fontSize: 32, color: 'var(--color-leaf)' }} />
          <Typography
            variant="h5"
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              color: 'var(--color-ink)'
            }}
          >
            Krishi
          </Typography>
          <Button
            variant="text"
            sx={{
              color: 'var(--color-ink)',
              mr: 2,
              '&:hover': {
                bgcolor: 'rgba(123, 75, 42, 0.08)'
              }
            }}
            onClick={() => navigate('/feedback')}
          >
            Contact
          </Button>
          <Button
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, var(--color-leaf) 0%, #3fa24a 100%)',
              color: 'white',
              px: 3,
              borderRadius: '999px',
              '&:hover': {
                background: 'linear-gradient(135deg, var(--color-leaf-dark) 0%, var(--color-leaf) 100%)'
              }
            }}
            onClick={() => navigate('/login')}
          >
            Get Started
          </Button>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          background: 'radial-gradient(circle at top, #ffffff 0%, var(--color-cream) 40%, var(--color-sand) 100%)',
          color: 'var(--color-ink)',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            width: 320,
            height: 320,
            right: { xs: -120, md: -60 },
            top: { xs: -140, md: -80 },
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, rgba(244, 182, 61, 0.5), transparent 70%)',
            animation: 'floatSlow 16s ease-in-out infinite'
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            width: 260,
            height: 260,
            left: { xs: -140, md: -80 },
            bottom: { xs: -140, md: -80 },
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, rgba(47, 125, 56, 0.35), transparent 70%)',
            animation: 'floatSlow 18s ease-in-out infinite'
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ maxWidth: 560 }}>
                <Chip
                  label="Trusted agri marketplace"
                  sx={{
                    bgcolor: 'var(--color-ink)',
                    color: 'white',
                    mb: 3,
                    px: 2,
                    py: 2.5,
                    fontSize: '0.85rem',
                    letterSpacing: '0.02em'
                  }}
                />
                <Typography
                  variant={isMobile ? 'h3' : 'h2'}
                  component="h1"
                  sx={{
                    fontWeight: 800,
                    fontFamily: 'var(--font-display)',
                    mb: 3,
                    lineHeight: 1.1
                  }}
                >
                  A marketplace built for farmers and buyers
                  <Box component="span" sx={{ display: 'block', color: 'var(--color-leaf)' }}>
                    honest prices, real connections
                  </Box>
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    mb: 3,
                    color: 'rgba(28, 27, 23, 0.8)',
                    lineHeight: 1.7,
                    fontWeight: 500
                  }}
                >
                  List crops, chat with verified buyers, and close deals with confidence. Krishi keeps it simple,
                  fast, and fair for every transaction.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 4 }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForward />}
                    sx={{
                      background: 'linear-gradient(135deg, var(--color-leaf) 0%, #3fa24a 100%)',
                      px: 4,
                      borderRadius: '999px',
                      fontSize: '1rem',
                      fontWeight: 700,
                      '&:hover': {
                        background: 'linear-gradient(135deg, var(--color-leaf-dark) 0%, var(--color-leaf) 100%)'
                      }
                    }}
                    onClick={() => navigate('/login')}
                  >
                    I am a Farmer
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: 'var(--color-ink)',
                      color: 'var(--color-ink)',
                      px: 4,
                      borderRadius: '999px',
                      fontSize: '1rem',
                      fontWeight: 700,
                      '&:hover': {
                        borderColor: 'var(--color-ink)',
                        bgcolor: 'rgba(28, 27, 23, 0.05)'
                      }
                    }}
                    onClick={() => navigate('/login')}
                  >
                    I am a Buyer
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                  {heroBadges.map((badge, index) => (
                    <Chip
                      key={index}
                      icon={React.cloneElement(badge.icon, { sx: { color: 'var(--color-leaf)' } })}
                      label={badge.label}
                      sx={{
                        bgcolor: 'white',
                        border: '1px solid rgba(123, 75, 42, 0.2)',
                        px: 1
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'grid', gap: 2 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 'var(--radius-xl)',
                    border: '1px solid rgba(123, 75, 42, 0.18)',
                    bgcolor: 'rgba(255, 255, 255, 0.92)',
                    boxShadow: 'var(--shadow-soft)',
                    backdropFilter: 'blur(8px)'
                  }}
                >
                  <Typography variant="overline" sx={{ color: 'var(--color-soil)', letterSpacing: '0.2em' }}>
                    Market Pulse
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
                    Live prices today
                  </Typography>
                  <Box sx={{ display: 'grid', gap: 1.5 }}>
                    {marketPulse.map((row, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          p: 1.5,
                          borderRadius: 2,
                          bgcolor: 'var(--color-cream)'
                        }}
                      >
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                            {row.crop}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {row.price}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {row.up ? (
                            <TrendingUp sx={{ color: 'var(--color-leaf)' }} />
                          ) : (
                            <TrendingDown sx={{ color: 'var(--color-clay)' }} />
                          )}
                          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                            {row.trend}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Paper>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 'var(--radius-xl)',
                    border: '1px solid rgba(123, 75, 42, 0.18)',
                    bgcolor: 'rgba(255, 255, 255, 0.9)'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: '50%',
                        bgcolor: 'var(--color-sun)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        animation: 'pulseGlow 3.5s ease-in-out infinite'
                      }}
                    >
                      <Chat sx={{ color: '#1c1b17', fontSize: 28 }} />
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Instant chat and support
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Negotiate prices, share details, and confirm delivery in real time.
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box
        sx={{
          bgcolor: 'white',
          py: 6,
          borderBottom: '1px solid rgba(123, 75, 42, 0.12)'
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 76,
                      height: 76,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--color-leaf) 0%, #3fa24a 100%)',
                      color: 'white',
                      mb: 2
                    }}
                  >
                    {React.cloneElement(stat.icon, { sx: { fontSize: 36 } })}
                  </Box>
                  <Typography variant="h4" sx={{ fontWeight: 800, color: 'var(--color-leaf)', mb: 0.5 }}>
                    {stat.number}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 11 } }}>
        <Box sx={{ textAlign: 'center', mb: 7 }}>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 800, mb: 2 }}>
            Why farmers choose Krishi
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '620px', mx: 'auto' }}>
            A clean, trustworthy platform for selling and buying crops without the friction.
          </Typography>
        </Box>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  p: 3,
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid rgba(123, 75, 42, 0.12)',
                  background: 'white',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 18px 30px rgba(28, 27, 23, 0.12)'
                  }
                }}
              >
                <CardContent sx={{ p: 0 }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 64,
                      height: 64,
                      borderRadius: 2.5,
                      bgcolor: feature.tone,
                      color: feature.accent,
                      mb: 2
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 800, mb: 1.5 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: 'var(--color-cream)', py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 800 }}>
              How it works
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Simple steps for every role on the platform.
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {flows.map((flow, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    p: 4,
                    borderRadius: 'var(--radius-xl)',
                    border: '1px solid rgba(123, 75, 42, 0.12)',
                    background: 'white'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        bgcolor: 'rgba(47, 125, 56, 0.12)',
                        color: flow.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {flow.icon}
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                      {flow.title}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'grid', gap: 1.5, mb: 3 }}>
                    {flow.steps.map((step, stepIndex) => (
                      <Box key={stepIndex} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <CheckCircle sx={{ color: flow.color }} />
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {step}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                  <Button
                    variant="outlined"
                    endIcon={<ArrowForward />}
                    onClick={() => navigate('/login')}
                    sx={{
                      borderColor: flow.color,
                      color: flow.color,
                      fontWeight: 700,
                      '&:hover': {
                        borderColor: flow.color,
                        bgcolor: 'rgba(47, 125, 56, 0.08)'
                      }
                    }}
                  >
                    {flow.cta}
                  </Button>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box
        sx={{
          background: 'linear-gradient(135deg, var(--color-leaf-dark) 0%, var(--color-leaf) 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }
        }}
      >
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <Box>
            <Speed sx={{ fontSize: 76, mb: 3, opacity: 0.9 }} />
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 800, mb: 2 }}>
              Ready to start your next deal?
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, opacity: 0.95, lineHeight: 1.7 }}>
              Join Krishi today and unlock a faster way to sell and buy agricultural produce.
            </Typography>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForward />}
              sx={{
                bgcolor: 'white',
                color: 'var(--color-leaf)',
                px: 6,
                py: 1.8,
                fontSize: '1.1rem',
                fontWeight: 800,
                borderRadius: '999px',
                boxShadow: '0 10px 24px rgba(0,0,0,0.25)',
                '&:hover': {
                  bgcolor: '#f5f5f5',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 14px 28px rgba(0,0,0,0.3)'
                },
                transition: 'all 0.3s ease'
              }}
              onClick={() => navigate('/login')}
            >
              Start free in 2 minutes
            </Button>
          </Box>
        </Container>
      </Box>

      <Box sx={{ bgcolor: '#1b1b16', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Agriculture sx={{ mr: 1, fontSize: 32 }} />
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  Krishi
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ opacity: 0.8, lineHeight: 1.7 }}>
                A farmer-first marketplace connecting growers with serious buyers across India.
                No middlemen, fair prices, secure transactions.
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                Quick Links
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button
                  color="inherit"
                  onClick={() => navigate('/login')}
                  sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                >
                  Get Started
                </Button>
                <Button
                  color="inherit"
                  onClick={() => navigate('/feedback')}
                  sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                >
                  Contact Us
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                Support
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Support sx={{ mr: 1, fontSize: 20 }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  24/7 Customer Support
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <VerifiedUser sx={{ mr: 1, fontSize: 20 }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Verified & Secure Platform
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', mt: 4, pt: 4, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              (c) 2025 Krishi Marketplace. All rights reserved.
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, opacity: 0.6 }}>
              Built for farmers, for buyers, for a better market.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
