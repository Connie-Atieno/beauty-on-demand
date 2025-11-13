import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Box,
  Chip,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { Search, LocationOn, Star, Schedule } from '@mui/icons-material';
import { providersAPI, servicesAPI } from '../services/api';
import { ServiceProvider } from '../types';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home: React.FC = () => {
  const [providers, setProviders] = useState<ServiceProvider[]>([]);
  const [loading, setLoading] = useState(false);
  const [serviceType, setServiceType] = useState('');
  const [serviceTypes, setServiceTypes] = useState<any[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchServiceTypes();
    getUserLocation();
  }, []);

  useEffect(() => {
    if (userLocation) {
      fetchNearbyProviders();
    }
  }, [userLocation, serviceType]);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          // Default to a location if geolocation fails
          setUserLocation({ lat: 40.7128, lng: -74.0060 }); // New York default
        }
      );
    } else {
      setUserLocation({ lat: 40.7128, lng: -74.0060 });
    }
  };

  const fetchServiceTypes = async () => {
    try {
      const response = await servicesAPI.getTypes();
      setServiceTypes(response.data);
    } catch (error) {
      console.error('Error fetching service types:', error);
    }
  };

  const fetchNearbyProviders = async () => {
    if (!userLocation) return;
    setLoading(true);
    try {
      const response = await providersAPI.getNearby(
        userLocation.lat,
        userLocation.lng,
        10,
        serviceType || undefined
      );
      setProviders(response.data);
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (providerId: string) => {
    if (!user) {
      navigate('/login');
    } else {
      navigate('/dashboard', { state: { providerId } });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Beauty On-Demand 💅
        </Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Find nearby beauty salons and stylists
        </Typography>
      </Box>

      <Box sx={{ mb: 4, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Service Type</InputLabel>
          <Select
            value={serviceType}
            label="Service Type"
            onChange={(e) => setServiceType(e.target.value)}
          >
            <MenuItem value="">All Services</MenuItem>
            {serviceTypes.map((type) => (
              <MenuItem key={type.value} value={type.value}>
                {type.icon} {type.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          variant="contained"
          startIcon={<Search />}
          onClick={fetchNearbyProviders}
        >
          Search
        </Button>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {providers.map((provider) => (
            <Grid item xs={12} sm={6} md={4} key={provider._id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="div"
                  sx={{
                    pt: '56.25%',
                    backgroundColor: '#f0f0f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '4rem',
                  }}
                >
                  💅
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h2">
                    {provider.businessName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {provider.businessType}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, mb: 1 }}>
                    <Star sx={{ color: '#ffc107', mr: 0.5 }} />
                    <Typography variant="body2">
                      {provider.rating.toFixed(1)} ({provider.totalReviews} reviews)
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <LocationOn sx={{ fontSize: 16, mr: 0.5 }} />
                    <Typography variant="body2" color="text.secondary">
                      {provider.distance?.toFixed(2)} km away
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {provider.description}
                  </Typography>
                  <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {provider.services.slice(0, 3).map((service, index) => (
                      <Chip
                        key={index}
                        label={service.name}
                        size="small"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    variant="contained"
                    fullWidth
                    onClick={() => handleBookNow(provider._id)}
                  >
                    Book Now
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {!loading && providers.length === 0 && (
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography variant="h6" color="text.secondary">
            No providers found. Try adjusting your search.
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default Home;

