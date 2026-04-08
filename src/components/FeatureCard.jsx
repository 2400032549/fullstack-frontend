import React from 'react';
import { Card, CardContent, Stack, Typography } from '@mui/material';

const FeatureCard = ({ icon, title, description }) => {
  return (
    <Card
      sx={{
        height: '100%',
        borderRadius: 4,
        border: '1px solid var(--border)',
        backdropFilter: 'blur(20px)',
        backgroundColor: 'var(--card-bg)',
        transition: 'transform 260ms ease, box-shadow 260ms ease',
        boxShadow: '0 12px 30px rgba(0, 212, 255, 0.1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 18px 38px rgba(0, 212, 255, 0.2)',
        },
      }}
    >
      <CardContent>
        <Stack spacing={2}>
          <Stack
            sx={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(140deg, rgba(0,212,255,0.2), rgba(255,107,107,0.2))',
              color: 'var(--accent)',
            }}
          >
            {icon}
          </Stack>
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'var(--text-primary)' }}>
            {title}
          </Typography>
          <Typography variant="body1" sx={{ color: 'var(--text-secondary)' }}>
            {description}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
