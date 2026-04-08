import React from 'react';
import { Box, IconButton, Typography, Link as MuiLink } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Link as RouterLink } from 'react-router-dom';

const AuthHeader = () => {
  return (
    <Box
      sx={{
        mb: 1.5,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7 }}>
        <IconButton
          component={RouterLink}
          to="/"
          size="small"
          aria-label="Back to home"
          sx={{
            color: 'var(--accent)',
            border: '1px solid var(--border)',
            backgroundColor: 'var(--card-bg)',
            transition: 'transform 0.16s ease, background-color 0.2s ease, border-color 0.2s ease',
            '&:hover': {
              transform: 'translateX(-2px)',
              backgroundColor: 'var(--secondary-bg)',
              borderColor: 'var(--accent)',
            },
          }}
        >
          <ArrowBackRoundedIcon fontSize="small" />
        </IconButton>

        <MuiLink
          component={RouterLink}
          to="/"
          underline="none"
          sx={{
            fontSize: '0.95rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            transition: 'color 0.2s ease',
            '&:hover': {
              color: 'var(--accent)',
            },
          }}
        >
          Mentor360
        </MuiLink>
      </Box>

      <MuiLink
        component={RouterLink}
        to="/"
        underline="none"
        sx={{
          fontSize: '0.85rem',
          fontWeight: 600,
          color: 'var(--text-secondary)',
          transition: 'color 0.2s ease',
          '&:hover': {
            color: 'var(--accent)',
          },
        }}
      >
        Home
      </MuiLink>
    </Box>
  );
};

export default AuthHeader;
