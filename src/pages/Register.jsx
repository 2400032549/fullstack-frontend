import React, { useEffect, useState } from 'react';
import {
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
  Stack,
} from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import AuthHeader from '../components/AuthHeader';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: localStorage.getItem('selectedRole') || '',
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem('selectedRole');
    if (!role) {
      setError('Please select a role from the landing page before registering.');
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password || !formData.role) {
      setError('Please fill in all fields.');
      return;
    }

    if (!EMAIL_REGEX.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setError(null);
    setLoading(true);
    setSuccess(false);

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      };

      const response = await api.post('/authentication/register', payload);

      if (response.data) {
        setSuccess(true);
        localStorage.removeItem('selectedRole');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data?.message || 'Registration failed. Please check the backend errors.');
      } else if (err.request) {
        setError('No response from the server. Is the backend running?');
      } else {
        setError('An error occurred during registration: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(145deg, #0a0a0a 0%, #1a1a1a 45%, #2a2a2a 100%)',
        py: 4,
      }}
    >
      <Container maxWidth="xs">
        <AuthHeader />
        <Card
          elevation={0}
          sx={{
            p: 1,
            borderRadius: 4,
            border: '1px solid var(--border)',
            backdropFilter: 'blur(20px)',
            backgroundColor: 'var(--card-bg)',
            boxShadow: '0 18px 45px rgba(0, 212, 255, 0.1)',
          }}
        >
          <CardContent>
            <Stack spacing={0.8} sx={{ mb: 2.5 }}>
              <Typography variant="h5" align="center" sx={{ fontWeight: 900, color: 'var(--text-primary)' }}>
                Create an Account
              </Typography>
              <Typography variant="body2" align="center" sx={{ color: 'var(--text-secondary)' }}>
                Join Mentor360 today
              </Typography>
            </Stack>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                Account created successfully! Redirecting to login...
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <TextField
                margin="normal"
                required
                fullWidth
                id="name"
                label="Full Name"
                name="name"
                autoComplete="name"
                autoFocus
                value={formData.name}
                onChange={handleChange}
                disabled={loading || success}
                variant="outlined"
              />
              <TextField
                margin="normal"
                required
                fullWidth
                id="email"
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                disabled={loading || success}
                variant="outlined"
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type="password"
                id="password"
                autoComplete="new-password"
                value={formData.password}
                onChange={handleChange}
                disabled={loading || success}
                variant="outlined"
              />
              <TextField
                margin="normal"
                fullWidth
                label="Selected Role"
                value={formData.role || 'No role selected'}
                disabled
                helperText="Choose your role from the landing page"
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{
                  mt: 3,
                  mb: 2,
                  minHeight: 44,
                  borderRadius: 2.5,
                  textTransform: 'none',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #00d4ff, #ff6b6b)',
                }}
                disabled={loading || success || !formData.role}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Register'}
              </Button>

              <Typography align="center" variant="body2" sx={{ color: 'var(--text-secondary)' }}>
                Already have an account?{' '}
                <Link to="/login" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>
                  Log in
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Register;
