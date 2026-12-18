import React from 'react';
import { Typography } from '@mui/material';

const SectionTitle = ({ children }) => (
  <Typography variant="h4" component="h2" sx={{
    fontSize: '1.5rem',
    mb: 3,
    '&::after': { content: '""', display: 'block', width: 32, height: 3, mt: 0.75, backgroundColor: 'primary.main' },
  }}>
    {children}
  </Typography>
);

export default SectionTitle;
