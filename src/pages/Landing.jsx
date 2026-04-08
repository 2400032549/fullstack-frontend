import React from 'react';
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import PersonSearchRoundedIcon from '@mui/icons-material/PersonSearchRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import KeyboardDoubleArrowRightRoundedIcon from '@mui/icons-material/KeyboardDoubleArrowRightRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';

const features = [
  {
    title: 'Find Mentors',
    description: 'Discover experienced mentors aligned with your learning goals and growth path.',
    icon: <PersonSearchRoundedIcon fontSize="medium" />,
  },
  {
    title: 'Book Sessions',
    description: 'Schedule one-on-one sessions with seamless booking and availability visibility.',
    icon: <EventAvailableRoundedIcon fontSize="medium" />,
  },
  {
    title: 'Track Progress',
    description: 'Monitor milestones, completed sessions, and your mentorship outcomes clearly.',
    icon: <TimelineRoundedIcon fontSize="medium" />,
  },
  {
    title: 'Real-time Interaction',
    description: 'Connect through chat and collaborative interactions for continuous learning.',
    icon: <ForumRoundedIcon fontSize="medium" />,
  },
];

const steps = ['Register', 'Find Mentor', 'Book Session', 'Track Progress'];

const sectionShell = {
  borderRadius: 5,
  border: '1px solid var(--border)',
  backdropFilter: 'blur(20px)',
  backgroundColor: 'var(--card-bg)',
  boxShadow: '0 18px 45px rgba(0, 212, 255, 0.1)',
};

const Landing = () => {
  const navigate = useNavigate();

  const selectRoleAndGoToRegister = (role) => {
    localStorage.setItem('selectedRole', role);
    navigate('/register');
  };

  return (
    <Box sx={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 55%, #0a0a0a 100%)' }}>
      <Navbar />

      <HeroSection
        onJoinAsMentee={() => selectRoleAndGoToRegister('MENTEE')}
        onJoinAsMentor={() => selectRoleAndGoToRegister('MENTOR')}
      />

      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Paper id="about" sx={{ p: { xs: 3, md: 5 }, ...sectionShell }}>
          <Typography variant="h4" sx={{ fontWeight: 900, color: 'var(--accent)', mb: 1.5 }}>
            Revolutionize Your Learning Journey
          </Typography>
          <Typography variant="body1" sx={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8 }}>
            Mentor360 transforms mentorship into a dynamic, tech-driven experience. Connect with industry experts, schedule personalized sessions, and accelerate your career growth through innovative tracking and real-time collaboration tools designed for the modern learner.
          </Typography>
        </Paper>
      </Container>

      <Container id="features" maxWidth="lg" sx={{ pb: { xs: 8, md: 10 } }}>
        <Stack spacing={1.2} sx={{ mb: 3.5 }}>
          <Typography variant="h4" sx={{ fontWeight: 900, color: 'var(--accent)' }}>
            Cutting-Edge Features for Tomorrow's Leaders
          </Typography>
          <Typography variant="body1" sx={{ color: 'var(--text-secondary)' }}>
            Experience mentorship reimagined with AI-powered matching and immersive learning tools.
          </Typography>
        </Stack>

        <Grid container spacing={2.5}>
          {features.map((feature) => (
            <Grid key={feature.title} size={{ xs: 12, sm: 6, md: 3 }}>
              <FeatureCard {...feature} />
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container id="how-it-works" maxWidth="lg" sx={{ pb: { xs: 8, md: 10 } }}>
        <Paper sx={{ p: { xs: 3, md: 5 }, ...sectionShell }}>
          <Typography variant="h4" sx={{ fontWeight: 900, color: 'var(--accent)', mb: 3 }}>
            Seamless Journey to Success
          </Typography>
          <Grid container spacing={2}>
            {steps.map((step, index) => (
              <Grid key={step} size={{ xs: 12, sm: 6, md: 3 }}>
                <Stack
                  spacing={1.5}
                  sx={{
                    p: 2.2,
                    borderRadius: 3,
                    backgroundColor: 'var(--card-bg)',
                    border: '1px solid var(--border)',
                    minHeight: 145,
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 900, color: 'var(--accent-secondary)' }}>
                    {index + 1}
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                    {step}
                  </Typography>
                  <KeyboardDoubleArrowRightRoundedIcon sx={{ color: 'var(--accent)' }} />
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Container>

      <Container id="contact" maxWidth="lg" sx={{ pb: { xs: 8, md: 10 } }}>
        <Paper
          sx={{
            p: { xs: 3, md: 6 },
            borderRadius: 5,
            color: 'var(--text-primary)',
            background: 'linear-gradient(145deg, #00d4ff, #ff6b6b)',
            boxShadow: '0 18px 45px rgba(0, 212, 255, 0.3)',
          }}
        >
          <Stack spacing={2} alignItems="flex-start">
            <Typography variant="h4" sx={{ fontWeight: 900 }}>
              Ignite Your Potential Now
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: 650, opacity: 0.9 }}>
              Unlock limitless possibilities with personalized mentorship. Choose your path and embark on a transformative learning adventure with Mentor360.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button
                variant="contained"
                startIcon={<RocketLaunchRoundedIcon />}
                onClick={() => selectRoleAndGoToRegister('MENTEE')}
                sx={{
                  textTransform: 'none',
                  fontWeight: 700,
                  borderRadius: 3,
                  background: 'var(--primary-bg)',
                  color: 'var(--accent)',
                  '&:hover': {
                    background: 'var(--secondary-bg)',
                  },
                }}
              >
                Join as Mentee
              </Button>
              <Button
                variant="outlined"
                onClick={() => selectRoleAndGoToRegister('MENTOR')}
                sx={{
                  textTransform: 'none',
                  fontWeight: 700,
                  borderRadius: 3,
                  color: 'var(--primary-bg)',
                  borderColor: 'var(--primary-bg)',
                  background: 'var(--text-primary)',
                  '&:hover': {
                    background: 'var(--text-secondary)',
                  },
                }}
              >
                Join as Mentor
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Container>

      <Box
        component="footer"
        sx={{
          py: 3,
          px: 2,
          borderTop: '1px solid var(--border)',
          backgroundColor: 'var(--secondary-bg)',
        }}
      >
        <Container
          maxWidth="lg"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
            flexWrap: 'wrap',
          }}
        >
          <Typography variant="body2" sx={{ color: 'rgba(16,35,79,0.78)' }}>
            MentorConnect
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(16,35,79,0.74)' }}>
            Copyright {new Date().getFullYear()} MentorConnect. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default Landing;
